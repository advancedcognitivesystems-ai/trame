# Layers

*The graph in force on 5 December 2026, ordered by distance to the goals.*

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
    n102["The questions of the machine<br/><small>Package</small>"]:::neutral
    n103["The people of the repository<br/><small>Package</small>"]:::neutral
    n104["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n105["How a movement eases<br/><small>Decision</small>"]:::neutral
    n106["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n107["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n108["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n109["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n110["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n111["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n112["How full the lungs are<br/><small>Requirement</small>"]:::held
    n113["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n114["Where a practice is<br/><small>Requirement</small>"]:::held
    n115["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n116["The moment of a practice<br/><small>Function</small>"]:::held
    n117["Names of the player<br/><small>Decision</small>"]:::neutral
    n118["Play a practice<br/><small>Function</small>"]:::held
    n119["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n120["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n121["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n122["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n123["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n124["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n125["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n126["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n127["The breath of a moment<br/><small>Requirement</small>"]:::held
    n128["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n129["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n130["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n131["The language of the app<br/><small>Requirement</small>"]:::held
    n132["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n133["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n134["In the person's language<br/><small>Goal</small>"]:::neutral
    n135["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n136["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n137["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n138["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n139["The device's languages, given<br/><small>Function</small>"]:::held
    n140["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n141["Holding the poses<br/><small>Scenario</small>"]:::held
    n142["The language of the home page<br/><small>Scenario</small>"]:::held
    n143["The app in memory<br/><small>Technical choice</small>"]:::held
    n144["Learning a sequence<br/><small>Scenario</small>"]:::held
    n145["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n146["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n147["A bowl that counts<br/><small>Function</small>"]:::held
    n148["A screen that records<br/><small>Function</small>"]:::held
    n149["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n150["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n151["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n152["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n153["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n154["After the preview<br/><small>Obligation</small>"]:::neutral
    n155["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n156["Approved for the public<br/><small>Check</small>"]:::unknown
    n157["What a run on GitHub recorded, brought back<br/><small>Technical choice</small>"]:::unknown
    n158["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n159["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n160["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n161["The content, reviewed<br/><small>Review</small>"]:::unknown
    n162["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n163["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n164["What the environment's scenario checks<br/><small>Message catalog</small>"]:::neutral
    n165["The environment, as decided<br/><small>Function</small>"]:::held
    n166["The public environment, set<br/><small>Shipment</small>"]:::unknown
    n167["What the environment's programs say<br/><small>Message catalog</small>"]:::neutral
    n168["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n169["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n170["A machine<br/><small>Environment</small>"]:::neutral
    n171["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
    n172["The machine is asked first<br/><small>Architecture decision</small>"]:::unknown
    n173["How a change merges<br/><small>Policy</small>"]:::neutral
    n174["On a phone<br/><small>Check</small>"]:::unknown
    n175["On the machine<br/><small>Technical choice</small>"]:::unknown
    n176["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n177["Open the page<br/><small>Entry point</small>"]:::held
    n178["Where Poselia's runs are brought back from<br/><small>Function</small>"]:::unknown
    n179["The machines Poselia is shipped from<br/><small>Decision</small>"]:::neutral
    n180["What the machine runs, for Poselia<br/><small>Function</small>"]:::unknown
    n181["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n182["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n183["How the page is opened<br/><small>Decision</small>"]:::neutral
    n184["The page opens<br/><small>Check</small>"]:::unknown
    n185["What the page is asked<br/><small>Function</small>"]:::held
    n186["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n187["Place the page<br/><small>Entry point</small>"]:::held
    n188["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n189["Poselia's repository<br/><small>Decision</small>"]:::neutral
    n190["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n191["A preview<br/><small>Shipment</small>"]:::unknown
    n192["The way of a preview<br/><small>Policy</small>"]:::neutral
    n193["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n194["D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia<br/><small>Amendment</small>"]:::neutral
    n195["The preview's script<br/><small>Artefact</small>"]:::unknown
    n196["The preview's workflow<br/><small>Artefact</small>"]:::unknown
    n197["The product holds<br/><small>Obligation</small>"]:::neutral
    n198["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n199["Where the public version is shipped from on GitHub<br/><small>Decision</small>"]:::neutral
    n200["The public environment, read<br/><small>Check</small>"]:::unknown
    n201["The way of a public version<br/><small>Policy</small>"]:::neutral
    n202["A public version<br/><small>Shipment</small>"]:::unknown
    n203["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n204["Who publishes Poselia<br/><small>Role</small>"]:::neutral
    n205["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n206["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n207["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n208["Read the public environment<br/><small>Entry point</small>"]:::held
    n209["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n210["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n211["The evidence of a run on GitHub comes back<br/><small>Architecture decision</small>"]:::unknown
    n212["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n213["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n214["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n215["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n216["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n217["Where the page is served<br/><small>Decision</small>"]:::neutral
    n218["Set the public environment<br/><small>Entry point</small>"]:::held
    n219["The way of a setting<br/><small>Policy</small>"]:::neutral
    n220["The public environment is set as decided<br/><small>Scenario</small>"]:::held
    n221["A teacher who practises<br/><small>Role</small>"]:::neutral
    n222["Poselia<br/><small>Artefact</small>"]:::unknown
    n223["What the machine must have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n224["A phase set by the person<br/><small>Requirement</small>"]:::held
    n225["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n226["The person's breath, kept<br/><small>Entity</small>"]:::held
    n227["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n228["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n229["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n230["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n231["The landmarks the person chose<br/><small>Function</small>"]:::held
    n232["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n233["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n234["The person's breath<br/><small>Function</small>"]:::held
    n235["Names of the settings<br/><small>Decision</small>"]:::neutral
    n236["The settings view<br/><small>Function</small>"]:::held
    n237["Show the settings<br/><small>Function</small>"]:::held
    n238["Tapping<br/><small>Decision</small>"]:::neutral
    n239["The voice the person chose<br/><small>Function</small>"]:::held
    n240["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n241["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n242["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n243["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n244["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n245["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n246["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n247["Light of the stage<br/><small>Decision</small>"]:::neutral
    n248["Views of the stage<br/><small>Decision</small>"]:::neutral
    n249["three.js<br/><small>Package</small>"]:::held
    n250["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n251["commands<br/><small>Package</small>"]:::neutral
    n252["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n253["documents<br/><small>Package</small>"]:::neutral
    n254["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n255["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n16
  n0 -->|Depends on| n9
  n0 -->|Depends on| n82
  n0 -->|Depends on| n117
  n0 -->|Depends on| n235
  n0 -->|Depends on| n64
  n0 -->|Depends on| n17
  n1 -->|Implements| n14
  n1 -->|Depends on| n76
  n1 -->|Depends on| n77
  n3 -->|Chooses| n1
  n3 -->|In| n13
  n3 -->|In| n18
  n4 -->|Serves| n136
  n4 -->|Serves| n134
  n4 -->|Depends on| n88
  n4 -->|Depends on| n85
  n4 -->|Depends on| n70
  n4 -->|Depends on| n91
  n4 -->|Depends on| n90
  n4 -->|Depends on| n69
  n4 -->|Depends on| n83
  n4 -->|Depends on| n84
  n5 -->|Chooses| n0
  n5 -->|Chooses| n244
  n5 -->|Chooses| n242
  n5 -->|In| n13
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n83
  n7 -->|Styles| n116
  n7 -->|Styles| n236
  n7 -->|Styles| n65
  n8 -->|Delivers| n15
  n8 -->|For| n13
  n8 -->|Written in| n87
  n8 -->|Styled by| n7
  n8 -->|Serves| n136
  n10 -->|Serves| n136
  n10 -->|Part of| n15
  n10 -->|Depends on| n16
  n10 -->|Depends on| n14
  n10 -->|Depends on| n4
  n10 -->|Depends on| n85
  n10 -->|Depends on| n118
  n10 -->|Depends on| n237
  n10 -->|Depends on| n234
  n10 -->|Depends on| n68
  n10 -->|Depends on| n67
  n15 -->|Deployed in| n13
  n20 -->|Refines| n136
  n20 -->|Depends on| n39
  n21 -->|Accepts| n20
  n22 -->|Refines| n136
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
  n26 -->|Serves| n136
  n26 -->|Depends on| n24
  n26 -->|Depends on| n40
  n26 -->|Depends on| n39
  n27 -->|Refines| n136
  n27 -->|Depends on| n40
  n27 -->|Depends on| n39
  n27 -->|Depends on| n25
  n28 -->|Accepts| n27
  n29 -->|Refines| n136
  n29 -->|Depends on| n40
  n29 -->|Depends on| n39
  n30 -->|Accepts| n29
  n31 -->|Refines| n136
  n31 -->|Depends on| n57
  n31 -->|Depends on| n39
  n31 -->|Depends on| n46
  n32 -->|Accepts| n31
  n34 -->|Refines| n136
  n35 -->|Accepts| n34
  n37 -->|Refines| n136
  n37 -->|Refines| n130
  n37 -->|Depends on| n31
  n37 -->|Depends on| n22
  n38 -->|Accepts| n37
  n39 -->|Serves| n136
  n41 -->|Refines| n136
  n41 -->|Depends on| n24
  n41 -->|Depends on| n40
  n41 -->|Depends on| n39
  n41 -->|Depends on| n26
  n41 -->|Depends on| n59
  n41 -->|Depends on| n33
  n42 -->|Accepts| n41
  n44 -->|Refines| n136
  n44 -->|Refines| n130
  n44 -->|Depends on| n31
  n44 -->|Depends on| n22
  n44 -->|Depends on| n54
  n44 -->|Depends on| n43
  n44 -->|Depends on| n46
  n44 -->|Depends on| n56
  n45 -->|Accepts| n44
  n47 -->|Refines| n136
  n47 -->|Depends on| n46
  n48 -->|Accepts| n47
  n49 -->|Refines| n136
  n49 -->|Depends on| n39
  n49 -->|Depends on| n51
  n49 -->|Depends on| n46
  n50 -->|Accepts| n49
  n52 -->|Refines| n136
  n52 -->|Depends on| n24
  n52 -->|Depends on| n39
  n52 -->|Depends on| n59
  n53 -->|Accepts| n52
  n54 -->|Refines| n136
  n54 -->|Depends on| n24
  n54 -->|Depends on| n39
  n54 -->|Depends on| n46
  n55 -->|Accepts| n54
  n57 -->|Refines| n136
  n57 -->|Depends on| n24
  n57 -->|Depends on| n39
  n58 -->|Accepts| n57
  n59 -->|Refines| n136
  n59 -->|Depends on| n39
  n59 -->|Depends on| n36
  n60 -->|Accepts| n59
  n61 -->|Refines| n136
  n61 -->|Depends on| n31
  n61 -->|Depends on| n22
  n61 -->|Depends on| n39
  n62 -->|Accepts| n61
  n63 -->|Serves| n136
  n63 -->|Depends on| n61
  n63 -->|Depends on| n71
  n63 -->|Depends on| n34
  n63 -->|Depends on| n91
  n63 -->|Depends on| n90
  n65 -->|Serves| n136
  n65 -->|Depends on| n88
  n65 -->|Depends on| n85
  n65 -->|Depends on| n83
  n65 -->|Depends on| n84
  n65 -->|Depends on| n74
  n65 -->|Depends on| n71
  n66 -->|Serves| n136
  n66 -->|Depends on| n73
  n66 -->|Depends on| n74
  n68 -->|Serves| n136
  n68 -->|Depends on| n16
  n68 -->|Depends on| n65
  n68 -->|Depends on| n66
  n68 -->|Depends on| n63
  n68 -->|Depends on| n67
  n68 -->|Depends on| n118
  n71 -->|Refines| n136
  n72 -->|Accepts| n71
  n74 -->|Refines| n136
  n74 -->|Depends on| n73
  n75 -->|Accepts| n74
  n76 -->|Languages offered| n70
  n76 -->|Serves| n136
  n77 -->|Languages offered| n70
  n77 -->|Serves| n136
  n79 -->|Refines| n136
  n79 -->|Depends on| n78
  n80 -->|Accepts| n79
  n83 -->|Serves| n136
  n83 -->|Depends on| n24
  n83 -->|Depends on| n81
  n83 -->|Depends on| n82
  n84 -->|Serves| n136
  n84 -->|Depends on| n31
  n84 -->|Depends on| n22
  n85 -->|Serves| n134
  n85 -->|Depends on| n70
  n85 -->|Depends on| n131
  n85 -->|Depends on| n89
  n88 -->|Serves| n134
  n88 -->|Depends on| n91
  n88 -->|Depends on| n90
  n88 -->|Depends on| n85
  n90 -->|Written in| n86
  n90 -->|Translates| n91
  n91 -->|Written in| n87
  n93 -->|Refines| n136
  n93 -->|Depends on| n39
  n93 -->|Depends on| n49
  n93 -->|Depends on| n20
  n93 -->|Depends on| n92
  n93 -->|Depends on| n51
  n94 -->|Accepts| n93
  n95 -->|Serves| n136
  n95 -->|Depends on| n93
  n95 -->|Depends on| n88
  n95 -->|Depends on| n85
  n97 -->|Serves| n136
  n98 -->|Serves| n136
  n99 -->|Serves| n136
  n100 -->|Serves| n136
  n101 -->|Serves| n136
  n102 -->|Serves| n136
  n103 -->|Serves| n136
  n104 -->|Serves| n136
  n106 -->|Refines| n129
  n106 -->|Depends on| n79
  n107 -->|Accepts| n106
  n108 -->|Refines| n129
  n108 -->|Depends on| n105
  n109 -->|Accepts| n108
  n110 -->|Refines| n129
  n111 -->|Accepts| n110
  n112 -->|Refines| n129
  n113 -->|Accepts| n112
  n114 -->|Refines| n129
  n115 -->|Accepts| n114
  n116 -->|Serves| n136
  n116 -->|Serves| n129
  n116 -->|Depends on| n114
  n116 -->|Depends on| n108
  n116 -->|Depends on| n112
  n116 -->|Depends on| n22
  n116 -->|Depends on| n95
  n116 -->|Depends on| n47
  n116 -->|Depends on| n96
  n116 -->|Depends on| n88
  n116 -->|Depends on| n85
  n116 -->|Depends on| n69
  n118 -->|Serves| n136
  n118 -->|Depends on| n16
  n118 -->|Depends on| n11
  n118 -->|Depends on| n239
  n118 -->|Depends on| n231
  n118 -->|Depends on| n119
  n118 -->|Depends on| n116
  n118 -->|Depends on| n88
  n118 -->|Depends on| n85
  n118 -->|Depends on| n248
  n119 -->|Serves| n136
  n119 -->|Serves| n129
  n119 -->|Depends on| n127
  n119 -->|Depends on| n31
  n119 -->|Depends on| n110
  n119 -->|Depends on| n106
  n120 -->|Serves| n129
  n120 -->|Applied by| n127
  n120 -->|Applied by| n110
  n121 -->|Serves| n130
  n121 -->|Applied by| n76
  n121 -->|Applied by| n14
  n121 -->|Applied by| n3
  n122 -->|Serves| n129
  n122 -->|Applied by| n230
  n123 -->|Serves| n134
  n123 -->|Applied by| n70
  n123 -->|Applied by| n131
  n124 -->|Serves| n136
  n124 -->|Applied by| n15
  n124 -->|Applied by| n8
  n124 -->|Applied by| n184
  n124 -->|Applied by| n5
  n125 -->|Serves| n136
  n125 -->|Applied by| n143
  n126 -->|Serves| n136
  n126 -->|Applied by| n135
  n126 -->|Applied by| n118
  n127 -->|Refines| n129
  n127 -->|Depends on| n133
  n128 -->|Accepts| n127
  n131 -->|Refines| n134
  n132 -->|Accepts| n131
  n137 -->|Verifies| n119
  n137 -->|Verifies| n116
  n137 -->|Verifies| n118
  n137 -->|Verifies| n22
  n137 -->|Verifies| n54
  n137 -->|Verifies| n52
  n137 -->|Verifies| n41
  n137 -->|Verifies| n29
  n137 -->|Verifies| n27
  n137 -->|Verifies| n39
  n137 -->|Verifies| n31
  n137 -->|Verifies| n57
  n137 -->|Verifies| n59
  n137 -->|Verifies| n26
  n137 -->|In| n18
  n137 -->|Depends on| n10
  n137 -->|Depends on| n19
  n137 -->|Depends on| n151
  n137 -->|Depends on| n54
  n137 -->|Depends on| n56
  n137 -->|Depends on| n40
  n137 -->|Depends on| n90
  n137 -->|Depends on| n149
  n138 -->|Verifies| n66
  n138 -->|Verifies| n63
  n138 -->|Verifies| n74
  n138 -->|Verifies| n71
  n138 -->|Verifies| n61
  n138 -->|Verifies| n119
  n138 -->|Verifies| n116
  n138 -->|In| n18
  n138 -->|Depends on| n66
  n138 -->|Depends on| n63
  n138 -->|Depends on| n119
  n138 -->|Depends on| n116
  n138 -->|Depends on| n76
  n138 -->|Depends on| n74
  n138 -->|Depends on| n54
  n138 -->|Depends on| n56
  n138 -->|Depends on| n40
  n138 -->|Depends on| n140
  n138 -->|Depends on| n149
  n139 -->|Depends on| n150
  n141 -->|Verifies| n68
  n141 -->|Verifies| n65
  n141 -->|Verifies| n66
  n141 -->|Verifies| n63
  n141 -->|Verifies| n118
  n141 -->|Verifies| n119
  n141 -->|Verifies| n116
  n141 -->|Verifies| n110
  n141 -->|Verifies| n106
  n141 -->|Verifies| n239
  n141 -->|Verifies| n147
  n141 -->|In| n18
  n141 -->|Depends on| n10
  n141 -->|Depends on| n19
  n141 -->|Depends on| n12
  n141 -->|Depends on| n67
  n141 -->|Depends on| n140
  n141 -->|Depends on| n40
  n141 -->|Depends on| n90
  n141 -->|Depends on| n149
  n142 -->|Verifies| n10
  n142 -->|Verifies| n4
  n142 -->|Verifies| n85
  n142 -->|Verifies| n88
  n142 -->|Verifies| n83
  n142 -->|Verifies| n84
  n142 -->|Verifies| n1
  n142 -->|Verifies| n139
  n142 -->|Verifies| n148
  n142 -->|In| n18
  n142 -->|Depends on| n10
  n142 -->|Depends on| n19
  n142 -->|Depends on| n89
  n142 -->|Depends on| n86
  n142 -->|Depends on| n87
  n142 -->|Depends on| n90
  n142 -->|Depends on| n91
  n142 -->|Depends on| n149
  n142 -->|Depends on| n76
  n142 -->|Depends on| n77
  n143 -->|Chooses| n148
  n143 -->|Chooses| n147
  n143 -->|Chooses| n139
  n143 -->|In| n18
  n144 -->|Verifies| n10
  n144 -->|Verifies| n118
  n144 -->|Verifies| n119
  n144 -->|Verifies| n116
  n144 -->|Verifies| n95
  n144 -->|Verifies| n93
  n144 -->|Verifies| n231
  n144 -->|In| n18
  n144 -->|Depends on| n10
  n144 -->|Depends on| n19
  n144 -->|Depends on| n67
  n144 -->|Depends on| n140
  n144 -->|Depends on| n90
  n144 -->|Depends on| n149
  n144 -->|Depends on| n76
  n144 -->|Depends on| n89
  n145 -->|Verifies| n237
  n145 -->|Verifies| n236
  n145 -->|Verifies| n234
  n145 -->|Verifies| n239
  n145 -->|Verifies| n232
  n145 -->|Verifies| n224
  n145 -->|Verifies| n10
  n145 -->|In| n18
  n145 -->|Depends on| n10
  n145 -->|Depends on| n19
  n145 -->|Depends on| n234
  n145 -->|Depends on| n152
  n145 -->|Depends on| n90
  n145 -->|Depends on| n149
  n146 -->|Verifies| n118
  n146 -->|Verifies| n119
  n146 -->|Verifies| n116
  n146 -->|Verifies| n10
  n146 -->|In| n18
  n146 -->|Depends on| n10
  n146 -->|Depends on| n19
  n146 -->|Depends on| n151
  n146 -->|Depends on| n90
  n146 -->|Depends on| n86
  n146 -->|Depends on| n149
  n147 -->|Implements| n11
  n147 -->|Implements| n12
  n148 -->|Implements| n16
  n148 -->|Implements| n19
  n149 -->|Written in| n86
  n154 -->|Serves| n136
  n155 -->|Serves| n136
  n156 -->|Checks| n182
  n156 -->|Signed by| n204
  n157 -->|Chooses| n178
  n157 -->|In| n170
  n159 -->|Serves| n136
  n160 -->|Serves| n136
  n161 -->|Reviews| n76
  n161 -->|Reviews| n77
  n161 -->|By the role| n221
  n162 -->|Serves| n130
  n163 -->|Serves| n136
  n164 -->|Written in| n86
  n165 -->|Serves| n136
  n165 -->|Depends on| n199
  n165 -->|Depends on| n204
  n166 -->|Requires| n200
  n166 -->|Deployed by| n218
  n166 -->|Programs assembled for| n170
  n166 -->|Follows the policy| n219
  n167 -->|Written in| n86
  n168 -->|Ships| n222
  n168 -->|Follows the policy| n173
  n169 -->|Serves| n136
  n171 -->|Verifies| n180
  n172 -->|Serves| n136
  n172 -->|Applied by| n223
  n172 -->|Applied by| n171
  n173 -->|Its obligations| n203
  n174 -->|Checks| n182
  n174 -->|Signed by| n186
  n174 -->|Verifies| n242
  n175 -->|In| n170
  n176 -->|Verifies| n177
  n176 -->|Verifies| n185
  n176 -->|In| n18
  n176 -->|Depends on| n177
  n176 -->|Depends on| n182
  n176 -->|Depends on| n185
  n176 -->|Depends on| n216
  n176 -->|Depends on| n70
  n176 -->|Depends on| n215
  n176 -->|Depends on| n212
  n177 -->|Serves| n136
  n177 -->|Part of| n190
  n177 -->|Depends on| n182
  n177 -->|Depends on| n70
  n177 -->|Depends on| n185
  n177 -->|Depends on| n183
  n177 -->|Depends on| n216
  n178 -->|Serves| n136
  n178 -->|Depends on| n189
  n180 -->|Depends on| n179
  n181 -->|Serves| n136
  n182 -->|Produced by| n8
  n184 -->|Checks| n182
  n184 -->|Run by| n177
  n184 -->|Verifies| n0
  n184 -->|Verifies| n244
  n185 -->|Serves| n136
  n185 -->|Depends on| n9
  n185 -->|Depends on| n64
  n185 -->|Depends on| n117
  n187 -->|Serves| n136
  n187 -->|Part of| n190
  n187 -->|Depends on| n182
  n187 -->|Depends on| n217
  n187 -->|Depends on| n216
  n188 -->|Verifies| n187
  n188 -->|In| n18
  n188 -->|Depends on| n187
  n188 -->|Depends on| n182
  n188 -->|Depends on| n217
  n188 -->|Depends on| n215
  n188 -->|Depends on| n212
  n190 -->|Deployed in| n170
  n191 -->|Ships| n182
  n191 -->|Requires| n171
  n191 -->|Deployed by| n187
  n191 -->|Programs assembled for| n170
  n191 -->|Follows the policy| n192
  n192 -->|Its obligations| n160
  n192 -->|Its obligations| n198
  n192 -->|Its obligations| n209
  n192 -->|Its obligations| n181
  n192 -->|Its obligations| n169
  n194 -->|Amends| n193
  n195 -->|Runs elsewhere| n191
  n196 -->|Runs elsewhere| n191
  n196 -->|Then runs, each once the one before shipped| n202
  n196 -->|Its writer's settings| n193
  n196 -->|Makes available, once shipped| n182
  n197 -->|Serves| n136
  n198 -->|Serves| n136
  n200 -->|Run by| n208
  n201 -->|Its obligations| n154
  n201 -->|Its obligations| n159
  n201 -->|Its obligations| n197
  n201 -->|Its obligations| n163
  n201 -->|Its obligations| n162
  n201 -->|Its obligations| n155
  n201 -->|Its obligations| n209
  n201 -->|Its obligations| n181
  n201 -->|Its obligations| n169
  n202 -->|Ships| n182
  n202 -->|Requires| n171
  n202 -->|Deployed by| n187
  n202 -->|Programs assembled for| n170
  n202 -->|Follows the policy| n201
  n203 -->|Serves| n136
  n206 -->|Amends| n205
  n207 -->|Runs elsewhere| n168
  n207 -->|Its writer's settings| n205
  n208 -->|Serves| n136
  n208 -->|Part of| n190
  n208 -->|Depends on| n189
  n208 -->|Depends on| n165
  n208 -->|Depends on| n167
  n209 -->|Serves| n136
  n210 -->|Ships| n196
  n210 -->|Ships| n195
  n210 -->|Ships| n207
  n211 -->|Serves| n136
  n211 -->|Applied by| n178
  n211 -->|Applied by| n157
  n212 -->|Written in| n86
  n213 -->|In| n18
  n214 -->|Serves| n130
  n214 -->|Serves| n136
  n214 -->|Applied by| n191
  n214 -->|Applied by| n202
  n214 -->|Applied by| n184
  n214 -->|Applied by| n174
  n214 -->|Applied by| n161
  n214 -->|Applied by| n177
  n214 -->|Applied by| n187
  n214 -->|Applied by| n158
  n214 -->|Applied by| n153
  n214 -->|Applied by| n196
  n214 -->|Applied by| n195
  n214 -->|Applied by| n210
  n214 -->|Applied by| n175
  n214 -->|Applied by| n213
  n216 -->|Written in| n86
  n218 -->|Serves| n136
  n218 -->|Part of| n190
  n218 -->|Depends on| n189
  n218 -->|Depends on| n165
  n218 -->|Depends on| n167
  n219 -->|Its obligations| n198
  n220 -->|Verifies| n208
  n220 -->|Verifies| n218
  n220 -->|Verifies| n165
  n220 -->|In| n18
  n220 -->|Depends on| n208
  n220 -->|Depends on| n218
  n220 -->|Depends on| n165
  n220 -->|Depends on| n199
  n220 -->|Depends on| n167
  n220 -->|Depends on| n164
  n223 -->|Chooses| n180
  n223 -->|In| n170
  n224 -->|Refines| n129
  n224 -->|Depends on| n227
  n225 -->|Accepts| n224
  n226 -->|Serves| n129
  n228 -->|Refines| n129
  n228 -->|Depends on| n227
  n229 -->|Accepts| n228
  n230 -->|In| n13
  n230 -->|In| n18
  n231 -->|Serves| n136
  n231 -->|Depends on| n89
  n232 -->|Refines| n129
  n232 -->|Depends on| n227
  n232 -->|Depends on| n238
  n233 -->|Accepts| n232
  n234 -->|Serves| n129
  n234 -->|Depends on| n226
  n234 -->|Depends on| n228
  n236 -->|Serves| n129
  n236 -->|Serves| n136
  n236 -->|Depends on| n88
  n236 -->|Depends on| n85
  n237 -->|Serves| n129
  n237 -->|Serves| n136
  n237 -->|Depends on| n16
  n237 -->|Depends on| n234
  n237 -->|Depends on| n239
  n237 -->|Depends on| n236
  n237 -->|Depends on| n224
  n237 -->|Depends on| n232
  n237 -->|Depends on| n133
  n239 -->|Serves| n136
  n239 -->|Depends on| n240
  n242 -->|Implements| n11
  n242 -->|Depends on| n241
  n244 -->|Implements| n17
  n244 -->|Uses| n249
  n244 -->|Uses| n250
  n244 -->|Depends on| n245
  n244 -->|Depends on| n247
  n244 -->|Depends on| n248
  n244 -->|Depends on| n246
  n251 -->|Serves| n136
  n252 -->|In| n170
  n253 -->|Serves| n136
  n254 -->|In| n13
  n255 -->|Serves| n136
  n255 -->|Applied by| n252
  n255 -->|Applied by| n254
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
  n76 -.->|Depends on| n133
  n77 -.->|Depends on| n69
  n77 -.->|Depends on| n127
  n77 -.->|Depends on| n79
  n77 -.->|Depends on| n34
  n77 -.->|Depends on| n74
  n94 -.->|Depends on| n31
  n94 -.->|Depends on| n22
  n94 -.->|Depends on| n20
  n154 -.->|Depends on| n191
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n194,n206,n243 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
