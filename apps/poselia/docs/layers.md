# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph app["Poselia · The app in a browser"]
    n0["The browser's screen<br/><small>Implementation</small>"]:::unknown
    n1["The content the app carries<br/><small>Function</small>"]:::held
    n2["Colours<br/><small>Decision</small>"]:::neutral
    n3["Content carried by the app<br/><small>Technical choice</small>"]:::held
    n4["The home view<br/><small>Function</small>"]:::held
    n5["The browser's realizations<br/><small>Technical choice</small>"]:::unknown
    n6["Measures<br/><small>Decision</small>"]:::neutral
    n7["Style of the page<br/><small>Style sheet</small>"]:::neutral
    n8["Poselia's page<br/><small>Delivery</small>"]:::neutral
    n9["Names of the screen<br/><small>Decision</small>"]:::neutral
    n10["Show the home page<br/><small>Entry point</small>"]:::held
  end
  subgraph architecture["Poselia · Architecture"]
    n11["Bowl<br/><small>Port</small>"]:::neutral
    n12["Bowl rung<br/><small>Port</small>"]:::neutral
    n13["Browser<br/><small>Environment</small>"]:::neutral
    n14["Content<br/><small>Port</small>"]:::neutral
    n15["Poselia in a browser<br/><small>Component</small>"]:::neutral
    n16["Screen<br/><small>Port</small>"]:::neutral
    n17["Stage<br/><small>Port</small>"]:::neutral
    n18["Test<br/><small>Environment</small>"]:::neutral
    n19["Views shown<br/><small>Port</small>"]:::neutral
  end
  subgraph body["Poselia · The body"]
    n20["The angle at a joint<br/><small>Requirement</small>"]:::held
    n21["Criteria of the angle at a joint<br/><small>Acceptance criteria</small>"]:::held
    n22["The body between two poses<br/><small>Requirement</small>"]:::held
    n23["Criteria of the body between two poses<br/><small>Acceptance criteria</small>"]:::held
    n24["Measures of the body<br/><small>Decision</small>"]:::neutral
    n25["How a foot's way is read<br/><small>Decision</small>"]:::neutral
    n26["A foot from its angles<br/><small>Function</small>"]:::held
    n27["A foot on its way<br/><small>Requirement</small>"]:::held
    n28["Criteria of a foot on its way<br/><small>Acceptance criteria</small>"]:::held
    n29["A hand on its way<br/><small>Requirement</small>"]:::held
    n30["Criteria of a hand on its way<br/><small>Acceptance criteria</small>"]:::held
    n31["A pose ready to move<br/><small>Requirement</small>"]:::held
    n32["Criteria of a pose ready to move<br/><small>Acceptance criteria</small>"]:::held
    n33["A knee kept above the mat<br/><small>Decision</small>"]:::neutral
    n34["Legs apart<br/><small>Requirement</small>"]:::held
    n35["Criteria of legs apart<br/><small>Acceptance criteria</small>"]:::held
    n36["How far a limb keeps from flat<br/><small>Decision</small>"]:::neutral
    n37["Every limb reaches<br/><small>Requirement</small>"]:::held
    n38["Criteria of every limb that reaches<br/><small>Acceptance criteria</small>"]:::held
    n39["The space of the mat<br/><small>Function</small>"]:::held
    n40["How a body moves<br/><small>Decision</small>"]:::neutral
    n41["A leg on its foot<br/><small>Requirement</small>"]:::held
    n42["Criteria of a leg on its foot<br/><small>Acceptance criteria</small>"]:::held
    n43["The points of a rest<br/><small>Decision</small>"]:::neutral
    n44["A pose rests on what it names<br/><small>Requirement</small>"]:::held
    n45["Criteria of a pose that rests on what it names<br/><small>Acceptance criteria</small>"]:::held
    n46["The names of the sides<br/><small>Decision</small>"]:::neutral
    n47["The legs in front and behind<br/><small>Requirement</small>"]:::held
    n48["Criteria of the legs in front and behind<br/><small>Acceptance criteria</small>"]:::held
    n49["Where a spot is<br/><small>Requirement</small>"]:::held
    n50["Criteria of where a spot is<br/><small>Acceptance criteria</small>"]:::held
    n51["Where a spot of the body is<br/><small>Decision</small>"]:::neutral
    n52["A leg that steps<br/><small>Requirement</small>"]:::held
    n53["Criteria of a leg that steps<br/><small>Acceptance criteria</small>"]:::held
    n54["The heights of the body's surface<br/><small>Requirement</small>"]:::held
    n55["Criteria of the heights of the body's surface<br/><small>Acceptance criteria</small>"]:::held
    n56["Touching the floor<br/><small>Decision</small>"]:::neutral
    n57["The trunk from its angles<br/><small>Requirement</small>"]:::held
    n58["Criteria of the trunk from its angles<br/><small>Acceptance criteria</small>"]:::held
    n59["A limb reaches its end<br/><small>Requirement</small>"]:::held
    n60["Criteria of a limb that reaches its end<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph composing["Poselia · Composing"]
    n61["Rising on a breath in<br/><small>Requirement</small>"]:::held
    n62["Criteria of rising on a breath in<br/><small>Acceptance criteria</small>"]:::held
    n63["A sequence composed<br/><small>Function</small>"]:::held
    n64["Names of the composer<br/><small>Decision</small>"]:::neutral
    n65["The composer<br/><small>Function</small>"]:::held
    n66["A sequence drawn by lot<br/><small>Function</small>"]:::held
    n67["What a composed practice holds<br/><small>Decision</small>"]:::neutral
    n68["Show the composer<br/><small>Function</small>"]:::held
  end
  subgraph content["Poselia · Content"]
    n69["Placeholders of a cue<br/><small>Decision</small>"]:::neutral
    n70["Languages offered<br/><small>Decision</small>"]:::neutral
    n71["Where the leading leg goes<br/><small>Requirement</small>"]:::held
    n72["Criteria of where the leading leg goes<br/><small>Acceptance criteria</small>"]:::held
    n73["The ways between levels<br/><small>Decision</small>"]:::neutral
    n74["A sequence that makes sense<br/><small>Requirement</small>"]:::held
    n75["Criteria of a sequence that makes sense<br/><small>Acceptance criteria</small>"]:::held
    n76["Poses<br/><small>Dataset</small>"]:::unknown
    n77["Sequences<br/><small>Dataset</small>"]:::unknown
    n78["How fast a voice speaks<br/><small>Decision</small>"]:::neutral
    n79["How long words take to say<br/><small>Requirement</small>"]:::held
    n80["Criteria of how long words take to say<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph drawing["Poselia · Drawings"]
    n81["Frame of a drawing<br/><small>Decision</small>"]:::neutral
    n82["Parts of a drawing<br/><small>Decision</small>"]:::neutral
    n83["The drawing of a pose<br/><small>Function</small>"]:::held
    n84["The body of a pose<br/><small>Function</small>"]:::held
  end
  subgraph language["Poselia · Language"]
    n85["The app's language<br/><small>Function</small>"]:::held
    n86["English<br/><small>Decision</small>"]:::neutral
    n87["French<br/><small>Decision</small>"]:::neutral
    n88["Words of the interface<br/><small>Function</small>"]:::held
    n89["Names of the preferences<br/><small>Decision</small>"]:::neutral
    n90["Words in English<br/><small>Message catalog</small>"]:::neutral
    n91["Words in French<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph marks["Poselia · Landmarks"]
    n92["How landmarks are drawn<br/><small>Decision</small>"]:::neutral
    n93["A landmark on the body<br/><small>Requirement</small>"]:::held
    n94["Criteria of a landmark on the body<br/><small>Acceptance criteria</small>"]:::held
    n95["The landmarks of a pose<br/><small>Function</small>"]:::held
    n96["When the landmarks are drawn<br/><small>Decision</small>"]:::neutral
  end
  subgraph packages["Poselia · Packages"]
    n97["Continuous integration<br/><small>Package</small>"]:::neutral
    n98["Data<br/><small>Package</small>"]:::neutral
    n99["Geometry<br/><small>Package</small>"]:::neutral
    n100["The judgment<br/><small>Package</small>"]:::neutral
    n101["Trame<br/><small>Package</small>"]:::neutral
    n102["The people of the repository<br/><small>Package</small>"]:::neutral
    n103["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n104["How a movement eases<br/><small>Decision</small>"]:::neutral
    n105["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n106["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n107["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n108["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n109["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n110["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n111["How full the lungs are<br/><small>Requirement</small>"]:::held
    n112["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n113["Where a practice is<br/><small>Requirement</small>"]:::held
    n114["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n115["The moment of a practice<br/><small>Function</small>"]:::held
    n116["Names of the player<br/><small>Decision</small>"]:::neutral
    n117["Play a practice<br/><small>Function</small>"]:::held
    n118["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n119["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n120["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n121["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n122["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n123["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n124["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n125["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n126["The breath of a moment<br/><small>Requirement</small>"]:::held
    n127["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n128["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n129["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n130["The language of the app<br/><small>Requirement</small>"]:::held
    n131["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n132["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n133["In the person's language<br/><small>Goal</small>"]:::neutral
    n134["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n135["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n136["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n137["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n138["The device's languages, given<br/><small>Function</small>"]:::held
    n139["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n140["Holding the poses<br/><small>Scenario</small>"]:::held
    n141["The language of the home page<br/><small>Scenario</small>"]:::held
    n142["The app in memory<br/><small>Technical choice</small>"]:::held
    n143["Learning a sequence<br/><small>Scenario</small>"]:::held
    n144["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n145["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n146["A bowl that counts<br/><small>Function</small>"]:::held
    n147["A screen that records<br/><small>Function</small>"]:::held
    n148["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n149["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n150["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n151["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n152["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n153["After the preview<br/><small>Obligation</small>"]:::neutral
    n154["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n155["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n156["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n157["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n158["The content, reviewed<br/><small>Review</small>"]:::unknown
    n159["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n160["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n161["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n162["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n163["A machine<br/><small>Environment</small>"]:::neutral
    n164["How a change merges<br/><small>Policy</small>"]:::neutral
    n165["On a phone<br/><small>Check</small>"]:::unknown
    n166["On the machine<br/><small>Technical choice</small>"]:::unknown
    n167["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n168["Open the page<br/><small>Entry point</small>"]:::held
    n169["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n170["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n171["How the page is opened<br/><small>Decision</small>"]:::neutral
    n172["The page opens<br/><small>Check</small>"]:::unknown
    n173["What the page is asked<br/><small>Function</small>"]:::held
    n174["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n175["Place the page<br/><small>Entry point</small>"]:::held
    n176["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n177["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n178["A preview<br/><small>Shipment</small>"]:::unknown
    n179["The way of a preview<br/><small>Policy</small>"]:::neutral
    n180["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n181["The preview's script<br/><small>Artefact</small>"]:::held
    n182["The preview's workflow<br/><small>Artefact</small>"]:::held
    n183["The product holds<br/><small>Obligation</small>"]:::neutral
    n184["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n185["The way of a public version<br/><small>Policy</small>"]:::neutral
    n186["A public version<br/><small>Shipment</small>"]:::unknown
    n187["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n188["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n189["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n190["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n191["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n192["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n193["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n194["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n195["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n196["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n197["Where the page is served<br/><small>Decision</small>"]:::neutral
    n198["A teacher who practises<br/><small>Role</small>"]:::neutral
    n199["Poselia<br/><small>Artefact</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n200["A phase set by the person<br/><small>Requirement</small>"]:::held
    n201["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n202["The person's breath, kept<br/><small>Entity</small>"]:::held
    n203["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n204["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n205["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n206["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n207["The landmarks the person chose<br/><small>Function</small>"]:::held
    n208["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n209["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n210["The person's breath<br/><small>Function</small>"]:::held
    n211["Names of the settings<br/><small>Decision</small>"]:::neutral
    n212["The settings view<br/><small>Function</small>"]:::held
    n213["Show the settings<br/><small>Function</small>"]:::held
    n214["Tapping<br/><small>Decision</small>"]:::neutral
    n215["The voice the person chose<br/><small>Function</small>"]:::held
    n216["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n217["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n218["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n219["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n220["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n221["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n222["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n223["Light of the stage<br/><small>Decision</small>"]:::neutral
    n224["Views of the stage<br/><small>Decision</small>"]:::neutral
    n225["three.js<br/><small>Package</small>"]:::held
    n226["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n227["commands<br/><small>Package</small>"]:::neutral
    n228["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n229["documents<br/><small>Package</small>"]:::neutral
    n230["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n231["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n16
  n0 -->|Depends on| n9
  n0 -->|Depends on| n82
  n0 -->|Depends on| n116
  n0 -->|Depends on| n211
  n0 -->|Depends on| n64
  n0 -->|Depends on| n17
  n1 -->|Implements| n14
  n1 -->|Depends on| n76
  n1 -->|Depends on| n77
  n3 -->|Chooses| n1
  n3 -->|In| n13
  n3 -->|In| n18
  n4 -->|Serves| n135
  n4 -->|Serves| n133
  n4 -->|Depends on| n88
  n4 -->|Depends on| n85
  n4 -->|Depends on| n70
  n4 -->|Depends on| n91
  n4 -->|Depends on| n90
  n4 -->|Depends on| n69
  n4 -->|Depends on| n83
  n4 -->|Depends on| n84
  n5 -->|Chooses| n0
  n5 -->|Chooses| n220
  n5 -->|Chooses| n218
  n5 -->|In| n13
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n83
  n7 -->|Styles| n115
  n7 -->|Styles| n212
  n7 -->|Styles| n65
  n8 -->|Delivers| n15
  n8 -->|For| n13
  n8 -->|Written in| n87
  n8 -->|Styled by| n7
  n8 -->|Serves| n135
  n10 -->|Serves| n135
  n10 -->|Part of| n15
  n10 -->|Depends on| n16
  n10 -->|Depends on| n14
  n10 -->|Depends on| n4
  n10 -->|Depends on| n85
  n10 -->|Depends on| n117
  n10 -->|Depends on| n213
  n10 -->|Depends on| n210
  n10 -->|Depends on| n68
  n10 -->|Depends on| n67
  n15 -->|Deployed in| n13
  n20 -->|Refines| n135
  n20 -->|Depends on| n39
  n21 -->|Accepts| n20
  n22 -->|Refines| n135
  n22 -->|Depends on| n24
  n22 -->|Depends on| n40
  n22 -->|Depends on| n39
  n22 -->|Depends on| n57
  n22 -->|Depends on| n26
  n22 -->|Depends on| n52
  n22 -->|Depends on| n27
  n22 -->|Depends on| n41
  n22 -->|Depends on| n29
  n22 -->|Depends on| n59
  n23 -->|Accepts| n22
  n26 -->|Serves| n135
  n26 -->|Depends on| n24
  n26 -->|Depends on| n40
  n26 -->|Depends on| n39
  n27 -->|Refines| n135
  n27 -->|Depends on| n40
  n27 -->|Depends on| n39
  n27 -->|Depends on| n25
  n28 -->|Accepts| n27
  n29 -->|Refines| n135
  n29 -->|Depends on| n40
  n29 -->|Depends on| n39
  n30 -->|Accepts| n29
  n31 -->|Refines| n135
  n31 -->|Depends on| n57
  n31 -->|Depends on| n39
  n31 -->|Depends on| n46
  n32 -->|Accepts| n31
  n34 -->|Refines| n135
  n35 -->|Accepts| n34
  n37 -->|Refines| n135
  n37 -->|Refines| n129
  n37 -->|Depends on| n31
  n37 -->|Depends on| n22
  n38 -->|Accepts| n37
  n39 -->|Serves| n135
  n41 -->|Refines| n135
  n41 -->|Depends on| n24
  n41 -->|Depends on| n40
  n41 -->|Depends on| n39
  n41 -->|Depends on| n26
  n41 -->|Depends on| n59
  n41 -->|Depends on| n33
  n42 -->|Accepts| n41
  n44 -->|Refines| n135
  n44 -->|Refines| n129
  n44 -->|Depends on| n31
  n44 -->|Depends on| n22
  n44 -->|Depends on| n54
  n44 -->|Depends on| n43
  n44 -->|Depends on| n46
  n44 -->|Depends on| n56
  n45 -->|Accepts| n44
  n47 -->|Refines| n135
  n47 -->|Depends on| n46
  n48 -->|Accepts| n47
  n49 -->|Refines| n135
  n49 -->|Depends on| n39
  n49 -->|Depends on| n51
  n49 -->|Depends on| n46
  n50 -->|Accepts| n49
  n52 -->|Refines| n135
  n52 -->|Depends on| n24
  n52 -->|Depends on| n39
  n52 -->|Depends on| n59
  n53 -->|Accepts| n52
  n54 -->|Refines| n135
  n54 -->|Depends on| n24
  n54 -->|Depends on| n39
  n54 -->|Depends on| n46
  n55 -->|Accepts| n54
  n57 -->|Refines| n135
  n57 -->|Depends on| n24
  n57 -->|Depends on| n39
  n58 -->|Accepts| n57
  n59 -->|Refines| n135
  n59 -->|Depends on| n39
  n59 -->|Depends on| n36
  n60 -->|Accepts| n59
  n61 -->|Refines| n135
  n61 -->|Depends on| n31
  n61 -->|Depends on| n22
  n61 -->|Depends on| n39
  n62 -->|Accepts| n61
  n63 -->|Serves| n135
  n63 -->|Depends on| n61
  n63 -->|Depends on| n71
  n63 -->|Depends on| n34
  n63 -->|Depends on| n91
  n63 -->|Depends on| n90
  n65 -->|Serves| n135
  n65 -->|Depends on| n88
  n65 -->|Depends on| n85
  n65 -->|Depends on| n83
  n65 -->|Depends on| n84
  n65 -->|Depends on| n74
  n65 -->|Depends on| n71
  n66 -->|Serves| n135
  n66 -->|Depends on| n73
  n66 -->|Depends on| n74
  n68 -->|Serves| n135
  n68 -->|Depends on| n16
  n68 -->|Depends on| n65
  n68 -->|Depends on| n66
  n68 -->|Depends on| n63
  n68 -->|Depends on| n67
  n68 -->|Depends on| n117
  n71 -->|Refines| n135
  n72 -->|Accepts| n71
  n74 -->|Refines| n135
  n74 -->|Depends on| n73
  n75 -->|Accepts| n74
  n76 -->|Languages offered| n70
  n76 -->|Serves| n135
  n77 -->|Languages offered| n70
  n77 -->|Serves| n135
  n79 -->|Refines| n135
  n79 -->|Depends on| n78
  n80 -->|Accepts| n79
  n83 -->|Serves| n135
  n83 -->|Depends on| n24
  n83 -->|Depends on| n81
  n83 -->|Depends on| n82
  n84 -->|Serves| n135
  n84 -->|Depends on| n31
  n84 -->|Depends on| n22
  n85 -->|Serves| n133
  n85 -->|Depends on| n70
  n85 -->|Depends on| n130
  n85 -->|Depends on| n89
  n88 -->|Serves| n133
  n88 -->|Depends on| n91
  n88 -->|Depends on| n90
  n88 -->|Depends on| n85
  n90 -->|Written in| n86
  n90 -->|Translates| n91
  n91 -->|Written in| n87
  n93 -->|Refines| n135
  n93 -->|Depends on| n39
  n93 -->|Depends on| n49
  n93 -->|Depends on| n20
  n93 -->|Depends on| n92
  n93 -->|Depends on| n51
  n94 -->|Accepts| n93
  n95 -->|Serves| n135
  n95 -->|Depends on| n93
  n95 -->|Depends on| n88
  n95 -->|Depends on| n85
  n97 -->|Serves| n135
  n98 -->|Serves| n135
  n99 -->|Serves| n135
  n100 -->|Serves| n135
  n101 -->|Serves| n135
  n102 -->|Serves| n135
  n103 -->|Serves| n135
  n105 -->|Refines| n128
  n105 -->|Depends on| n79
  n106 -->|Accepts| n105
  n107 -->|Refines| n128
  n107 -->|Depends on| n104
  n108 -->|Accepts| n107
  n109 -->|Refines| n128
  n110 -->|Accepts| n109
  n111 -->|Refines| n128
  n112 -->|Accepts| n111
  n113 -->|Refines| n128
  n114 -->|Accepts| n113
  n115 -->|Serves| n135
  n115 -->|Serves| n128
  n115 -->|Depends on| n113
  n115 -->|Depends on| n107
  n115 -->|Depends on| n111
  n115 -->|Depends on| n22
  n115 -->|Depends on| n95
  n115 -->|Depends on| n47
  n115 -->|Depends on| n96
  n115 -->|Depends on| n88
  n115 -->|Depends on| n85
  n115 -->|Depends on| n69
  n117 -->|Serves| n135
  n117 -->|Depends on| n16
  n117 -->|Depends on| n11
  n117 -->|Depends on| n215
  n117 -->|Depends on| n207
  n117 -->|Depends on| n118
  n117 -->|Depends on| n115
  n117 -->|Depends on| n88
  n117 -->|Depends on| n85
  n117 -->|Depends on| n224
  n118 -->|Serves| n135
  n118 -->|Serves| n128
  n118 -->|Depends on| n126
  n118 -->|Depends on| n31
  n118 -->|Depends on| n109
  n118 -->|Depends on| n105
  n119 -->|Serves| n128
  n119 -->|Applied by| n126
  n119 -->|Applied by| n109
  n120 -->|Serves| n129
  n120 -->|Applied by| n76
  n120 -->|Applied by| n14
  n120 -->|Applied by| n3
  n121 -->|Serves| n128
  n121 -->|Applied by| n206
  n122 -->|Serves| n133
  n122 -->|Applied by| n70
  n122 -->|Applied by| n130
  n123 -->|Serves| n135
  n123 -->|Applied by| n15
  n123 -->|Applied by| n8
  n123 -->|Applied by| n172
  n123 -->|Applied by| n5
  n124 -->|Serves| n135
  n124 -->|Applied by| n142
  n125 -->|Serves| n135
  n125 -->|Applied by| n134
  n125 -->|Applied by| n117
  n126 -->|Refines| n128
  n126 -->|Depends on| n132
  n127 -->|Accepts| n126
  n130 -->|Refines| n133
  n131 -->|Accepts| n130
  n136 -->|Verifies| n118
  n136 -->|Verifies| n115
  n136 -->|Verifies| n117
  n136 -->|Verifies| n22
  n136 -->|Verifies| n54
  n136 -->|Verifies| n52
  n136 -->|Verifies| n41
  n136 -->|Verifies| n29
  n136 -->|Verifies| n27
  n136 -->|Verifies| n39
  n136 -->|Verifies| n31
  n136 -->|Verifies| n57
  n136 -->|Verifies| n59
  n136 -->|Verifies| n26
  n136 -->|In| n18
  n136 -->|Depends on| n10
  n136 -->|Depends on| n19
  n136 -->|Depends on| n150
  n136 -->|Depends on| n54
  n136 -->|Depends on| n56
  n136 -->|Depends on| n40
  n136 -->|Depends on| n90
  n136 -->|Depends on| n148
  n137 -->|Verifies| n66
  n137 -->|Verifies| n63
  n137 -->|Verifies| n74
  n137 -->|Verifies| n71
  n137 -->|Verifies| n61
  n137 -->|Verifies| n118
  n137 -->|Verifies| n115
  n137 -->|In| n18
  n137 -->|Depends on| n66
  n137 -->|Depends on| n63
  n137 -->|Depends on| n118
  n137 -->|Depends on| n115
  n137 -->|Depends on| n76
  n137 -->|Depends on| n74
  n137 -->|Depends on| n54
  n137 -->|Depends on| n56
  n137 -->|Depends on| n40
  n137 -->|Depends on| n139
  n137 -->|Depends on| n148
  n138 -->|Depends on| n149
  n140 -->|Verifies| n68
  n140 -->|Verifies| n65
  n140 -->|Verifies| n66
  n140 -->|Verifies| n63
  n140 -->|Verifies| n117
  n140 -->|Verifies| n118
  n140 -->|Verifies| n115
  n140 -->|Verifies| n109
  n140 -->|Verifies| n105
  n140 -->|Verifies| n215
  n140 -->|Verifies| n146
  n140 -->|In| n18
  n140 -->|Depends on| n10
  n140 -->|Depends on| n19
  n140 -->|Depends on| n12
  n140 -->|Depends on| n67
  n140 -->|Depends on| n139
  n140 -->|Depends on| n40
  n140 -->|Depends on| n90
  n140 -->|Depends on| n148
  n141 -->|Verifies| n10
  n141 -->|Verifies| n4
  n141 -->|Verifies| n85
  n141 -->|Verifies| n88
  n141 -->|Verifies| n83
  n141 -->|Verifies| n84
  n141 -->|Verifies| n1
  n141 -->|Verifies| n138
  n141 -->|Verifies| n147
  n141 -->|In| n18
  n141 -->|Depends on| n10
  n141 -->|Depends on| n19
  n141 -->|Depends on| n89
  n141 -->|Depends on| n86
  n141 -->|Depends on| n87
  n141 -->|Depends on| n90
  n141 -->|Depends on| n91
  n141 -->|Depends on| n148
  n141 -->|Depends on| n76
  n141 -->|Depends on| n77
  n142 -->|Chooses| n147
  n142 -->|Chooses| n146
  n142 -->|Chooses| n138
  n142 -->|In| n18
  n143 -->|Verifies| n10
  n143 -->|Verifies| n117
  n143 -->|Verifies| n118
  n143 -->|Verifies| n115
  n143 -->|Verifies| n95
  n143 -->|Verifies| n93
  n143 -->|Verifies| n207
  n143 -->|In| n18
  n143 -->|Depends on| n10
  n143 -->|Depends on| n19
  n143 -->|Depends on| n67
  n143 -->|Depends on| n139
  n143 -->|Depends on| n90
  n143 -->|Depends on| n148
  n143 -->|Depends on| n76
  n143 -->|Depends on| n89
  n144 -->|Verifies| n213
  n144 -->|Verifies| n212
  n144 -->|Verifies| n210
  n144 -->|Verifies| n215
  n144 -->|Verifies| n208
  n144 -->|Verifies| n200
  n144 -->|Verifies| n10
  n144 -->|In| n18
  n144 -->|Depends on| n10
  n144 -->|Depends on| n19
  n144 -->|Depends on| n210
  n144 -->|Depends on| n151
  n144 -->|Depends on| n90
  n144 -->|Depends on| n148
  n145 -->|Verifies| n117
  n145 -->|Verifies| n118
  n145 -->|Verifies| n115
  n145 -->|Verifies| n10
  n145 -->|In| n18
  n145 -->|Depends on| n10
  n145 -->|Depends on| n19
  n145 -->|Depends on| n150
  n145 -->|Depends on| n90
  n145 -->|Depends on| n86
  n145 -->|Depends on| n148
  n146 -->|Implements| n11
  n146 -->|Implements| n12
  n147 -->|Implements| n16
  n147 -->|Implements| n19
  n148 -->|Written in| n86
  n153 -->|Serves| n135
  n154 -->|Serves| n135
  n156 -->|Serves| n135
  n157 -->|Serves| n135
  n158 -->|Reviews| n76
  n158 -->|Reviews| n77
  n158 -->|By the role| n198
  n159 -->|Serves| n129
  n160 -->|Serves| n135
  n161 -->|Ships| n199
  n161 -->|Follows the policy| n164
  n162 -->|Serves| n135
  n164 -->|Its obligations| n187
  n165 -->|Checks| n170
  n165 -->|Signed by| n174
  n165 -->|Verifies| n218
  n166 -->|In| n163
  n167 -->|Verifies| n168
  n167 -->|Verifies| n173
  n167 -->|In| n18
  n167 -->|Depends on| n168
  n167 -->|Depends on| n170
  n167 -->|Depends on| n173
  n167 -->|Depends on| n196
  n167 -->|Depends on| n70
  n167 -->|Depends on| n195
  n167 -->|Depends on| n192
  n168 -->|Serves| n135
  n168 -->|Part of| n177
  n168 -->|Depends on| n170
  n168 -->|Depends on| n70
  n168 -->|Depends on| n173
  n168 -->|Depends on| n171
  n168 -->|Depends on| n196
  n169 -->|Serves| n135
  n170 -->|Produced by| n8
  n172 -->|Checks| n170
  n172 -->|Run by| n168
  n172 -->|Verifies| n0
  n172 -->|Verifies| n220
  n173 -->|Serves| n135
  n173 -->|Depends on| n9
  n173 -->|Depends on| n64
  n173 -->|Depends on| n116
  n175 -->|Serves| n135
  n175 -->|Part of| n177
  n175 -->|Depends on| n170
  n175 -->|Depends on| n197
  n175 -->|Depends on| n196
  n176 -->|Verifies| n175
  n176 -->|In| n18
  n176 -->|Depends on| n175
  n176 -->|Depends on| n170
  n176 -->|Depends on| n197
  n176 -->|Depends on| n195
  n176 -->|Depends on| n192
  n177 -->|Deployed in| n163
  n178 -->|Ships| n170
  n178 -->|Deployed by| n175
  n178 -->|Programs assembled for| n163
  n178 -->|Follows the policy| n179
  n179 -->|Its obligations| n157
  n179 -->|Its obligations| n184
  n179 -->|Its obligations| n190
  n179 -->|Its obligations| n169
  n179 -->|Its obligations| n162
  n181 -->|Runs elsewhere| n178
  n182 -->|Runs elsewhere| n178
  n182 -->|Its writer's settings| n180
  n182 -->|Makes available, once shipped| n170
  n183 -->|Serves| n135
  n184 -->|Serves| n135
  n185 -->|Its obligations| n153
  n185 -->|Its obligations| n156
  n185 -->|Its obligations| n183
  n185 -->|Its obligations| n160
  n185 -->|Its obligations| n159
  n185 -->|Its obligations| n154
  n185 -->|Its obligations| n190
  n185 -->|Its obligations| n169
  n185 -->|Its obligations| n162
  n186 -->|Ships| n170
  n186 -->|Deployed by| n175
  n186 -->|Programs assembled for| n163
  n186 -->|Follows the policy| n185
  n187 -->|Serves| n135
  n189 -->|Runs elsewhere| n161
  n189 -->|Its writer's settings| n188
  n190 -->|Serves| n135
  n191 -->|Ships| n182
  n191 -->|Ships| n181
  n191 -->|Ships| n189
  n192 -->|Written in| n86
  n193 -->|In| n18
  n194 -->|Serves| n129
  n194 -->|Serves| n135
  n194 -->|Applied by| n178
  n194 -->|Applied by| n186
  n194 -->|Applied by| n172
  n194 -->|Applied by| n165
  n194 -->|Applied by| n158
  n194 -->|Applied by| n168
  n194 -->|Applied by| n175
  n194 -->|Applied by| n155
  n194 -->|Applied by| n152
  n194 -->|Applied by| n182
  n194 -->|Applied by| n181
  n194 -->|Applied by| n191
  n194 -->|Applied by| n166
  n194 -->|Applied by| n193
  n196 -->|Written in| n86
  n200 -->|Refines| n128
  n200 -->|Depends on| n203
  n201 -->|Accepts| n200
  n202 -->|Serves| n128
  n204 -->|Refines| n128
  n204 -->|Depends on| n203
  n205 -->|Accepts| n204
  n206 -->|In| n13
  n206 -->|In| n18
  n207 -->|Serves| n135
  n207 -->|Depends on| n89
  n208 -->|Refines| n128
  n208 -->|Depends on| n203
  n208 -->|Depends on| n214
  n209 -->|Accepts| n208
  n210 -->|Serves| n128
  n210 -->|Depends on| n202
  n210 -->|Depends on| n204
  n212 -->|Serves| n128
  n212 -->|Serves| n135
  n212 -->|Depends on| n88
  n212 -->|Depends on| n85
  n213 -->|Serves| n128
  n213 -->|Serves| n135
  n213 -->|Depends on| n16
  n213 -->|Depends on| n210
  n213 -->|Depends on| n215
  n213 -->|Depends on| n212
  n213 -->|Depends on| n200
  n213 -->|Depends on| n208
  n213 -->|Depends on| n132
  n215 -->|Serves| n135
  n215 -->|Depends on| n216
  n218 -->|Implements| n11
  n218 -->|Depends on| n217
  n220 -->|Implements| n17
  n220 -->|Uses| n225
  n220 -->|Uses| n226
  n220 -->|Depends on| n221
  n220 -->|Depends on| n223
  n220 -->|Depends on| n224
  n220 -->|Depends on| n222
  n227 -->|Serves| n135
  n228 -->|In| n163
  n229 -->|Serves| n135
  n230 -->|In| n13
  n231 -->|Serves| n135
  n231 -->|Applied by| n228
  n231 -->|Applied by| n230
  n23 -.->|Depends on| n24
  n23 -.->|Depends on| n31
  n23 -.->|Depends on| n40
  n30 -.->|Depends on| n40
  n42 -.->|Depends on| n24
  n50 -.->|Depends on| n31
  n50 -.->|Depends on| n22
  n55 -.->|Depends on| n31
  n55 -.->|Depends on| n22
  n58 -.->|Depends on| n24
  n75 -.->|Depends on| n73
  n75 -.->|Depends on| n34
  n75 -.->|Depends on| n31
  n75 -.->|Depends on| n71
  n75 -.->|Depends on| n40
  n75 -.->|Depends on| n54
  n75 -.->|Depends on| n22
  n75 -.->|Depends on| n56
  n76 -.->|Depends on| n44
  n76 -.->|Depends on| n37
  n76 -.->|Depends on| n79
  n76 -.->|Depends on| n132
  n77 -.->|Depends on| n69
  n77 -.->|Depends on| n126
  n77 -.->|Depends on| n79
  n77 -.->|Depends on| n34
  n77 -.->|Depends on| n74
  n94 -.->|Depends on| n31
  n94 -.->|Depends on| n22
  n94 -.->|Depends on| n20
  n153 -.->|Depends on| n178
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n219 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
