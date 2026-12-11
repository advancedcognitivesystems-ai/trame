# Layers

*The graph in force on 11 December 2026, ordered by distance to the goals.*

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
    n90["A text in the app's language<br/><small>Function</small>"]:::held
    n91["Words in English<br/><small>Message catalog</small>"]:::neutral
    n92["Words in French<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph marks["Poselia · Landmarks"]
    n93["How landmarks are drawn<br/><small>Decision</small>"]:::neutral
    n94["A landmark on the body<br/><small>Requirement</small>"]:::held
    n95["Criteria of a landmark on the body<br/><small>Acceptance criteria</small>"]:::held
    n96["The landmarks of a pose<br/><small>Function</small>"]:::held
    n97["When the landmarks are drawn<br/><small>Decision</small>"]:::neutral
  end
  subgraph packages["Poselia · Packages"]
    n98["Continuous integration<br/><small>Package</small>"]:::neutral
    n99["Data<br/><small>Package</small>"]:::neutral
    n100["Geometry<br/><small>Package</small>"]:::neutral
    n101["The judgment<br/><small>Package</small>"]:::neutral
    n102["Trame<br/><small>Package</small>"]:::neutral
    n103["The questions of the machine<br/><small>Package</small>"]:::neutral
    n104["The people of the repository<br/><small>Package</small>"]:::neutral
    n105["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n106["How a movement eases<br/><small>Decision</small>"]:::neutral
    n107["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n108["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n109["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n110["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n111["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n112["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n113["How full the lungs are<br/><small>Requirement</small>"]:::held
    n114["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n115["Where a practice is<br/><small>Requirement</small>"]:::held
    n116["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n117["The moment of a practice<br/><small>Function</small>"]:::held
    n118["Names of the player<br/><small>Decision</small>"]:::neutral
    n119["Play a practice<br/><small>Function</small>"]:::held
    n120["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n121["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n122["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n123["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n124["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n125["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n126["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n127["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n128["The breath of a moment<br/><small>Requirement</small>"]:::held
    n129["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n130["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n131["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n132["The language of the app<br/><small>Requirement</small>"]:::held
    n133["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n134["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n135["In the person's language<br/><small>Goal</small>"]:::neutral
    n136["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n137["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n138["At the edges<br/><small>Scenario</small>"]:::held
    n139["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n140["What was composed stays<br/><small>Scenario</small>"]:::held
    n141["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n142["Cases at the edges<br/><small>Decision</small>"]:::neutral
    n143["What the scenarios check at the edges<br/><small>Message catalog</small>"]:::neutral
    n144["The device's languages, given<br/><small>Function</small>"]:::held
    n145["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n146["Holding the poses<br/><small>Scenario</small>"]:::held
    n147["The language of the home page<br/><small>Scenario</small>"]:::held
    n148["The app in memory<br/><small>Technical choice</small>"]:::held
    n149["Learning a sequence<br/><small>Scenario</small>"]:::held
    n150["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n151["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n152["A bowl that counts<br/><small>Function</small>"]:::held
    n153["A screen that records<br/><small>Function</small>"]:::held
    n154["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n155["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n156["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n157["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n158["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n159["After the preview<br/><small>Obligation</small>"]:::neutral
    n160["After the public version<br/><small>Obligation</small>"]:::neutral
    n161["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n162["Approved for the public<br/><small>Check</small>"]:::unknown
    n163["What a run on GitHub recorded, brought back<br/><small>Technical choice</small>"]:::unknown
    n164["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n165["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n166["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n167["The content, reviewed<br/><small>Review</small>"]:::unknown
    n168["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n169["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n170["What the environment's scenario checks<br/><small>Message catalog</small>"]:::neutral
    n171["The environment, as decided<br/><small>Function</small>"]:::held
    n172["The public environment, set<br/><small>Shipment</small>"]:::unknown
    n173["What the environment's programs say<br/><small>Message catalog</small>"]:::neutral
    n174["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n175["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n176["A machine<br/><small>Environment</small>"]:::neutral
    n177["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
    n178["The machine is asked first<br/><small>Architecture decision</small>"]:::unknown
    n179["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n180["How a change merges<br/><small>Policy</small>"]:::neutral
    n181["On a phone<br/><small>Check</small>"]:::unknown
    n182["On the machine<br/><small>Technical choice</small>"]:::unknown
    n183["On the repository's site<br/><small>Shipment</small>"]:::unknown
    n184["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n185["Open the page<br/><small>Entry point</small>"]:::held
    n186["Where Poselia's runs are brought back from<br/><small>Function</small>"]:::unknown
    n187["The machines Poselia is shipped from<br/><small>Decision</small>"]:::neutral
    n188["What the machine runs, for Poselia<br/><small>Function</small>"]:::unknown
    n189["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n190["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n191["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n192["How the page is opened<br/><small>Decision</small>"]:::neutral
    n193["The page opens<br/><small>Check</small>"]:::unknown
    n194["What the page is asked<br/><small>Function</small>"]:::held
    n195["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n196["Place the page<br/><small>Entry point</small>"]:::held
    n197["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n198["Poselia's repository<br/><small>Decision</small>"]:::neutral
    n199["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n200["A preview<br/><small>Shipment</small>"]:::unknown
    n201["The way of a preview<br/><small>Policy</small>"]:::neutral
    n202["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n203["D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia<br/><small>Amendment</small>"]:::neutral
    n204["The preview's script<br/><small>Artefact</small>"]:::unknown
    n205["The preview's workflow<br/><small>Artefact</small>"]:::unknown
    n206["The product holds<br/><small>Obligation</small>"]:::neutral
    n207["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n208["Where the public version is shipped from on GitHub<br/><small>Decision</small>"]:::neutral
    n209["The public environment, read<br/><small>Check</small>"]:::unknown
    n210["The way of a public version<br/><small>Policy</small>"]:::neutral
    n211["A public version<br/><small>Shipment</small>"]:::unknown
    n212["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n213["Who publishes Poselia<br/><small>Role</small>"]:::neutral
    n214["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n215["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n216["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n217["Read the public environment<br/><small>Entry point</small>"]:::held
    n218["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n219["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n220["The evidence of a run on GitHub comes back<br/><small>Architecture decision</small>"]:::unknown
    n221["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n222["What the scenarios of the SDLC check at the edges<br/><small>Message catalog</small>"]:::neutral
    n223["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n224["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n225["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n226["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n227["Where the page is served<br/><small>Decision</small>"]:::neutral
    n228["Set the public environment<br/><small>Entry point</small>"]:::held
    n229["The way of a setting<br/><small>Policy</small>"]:::neutral
    n230["The public environment is set as decided<br/><small>Scenario</small>"]:::held
    n231["The way of the site<br/><small>Policy</small>"]:::neutral
    n232["A teacher who practises<br/><small>Role</small>"]:::neutral
    n233["Poselia<br/><small>Artefact</small>"]:::unknown
    n234["What the machine must have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n235["A phase set by the person<br/><small>Requirement</small>"]:::held
    n236["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n237["The person's breath, kept<br/><small>Entity</small>"]:::held
    n238["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n239["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n240["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n241["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n242["The landmarks the person chose<br/><small>Function</small>"]:::held
    n243["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n244["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n245["The person's breath<br/><small>Function</small>"]:::held
    n246["Names of the settings<br/><small>Decision</small>"]:::neutral
    n247["The settings view<br/><small>Function</small>"]:::held
    n248["Show the settings<br/><small>Function</small>"]:::held
    n249["Tapping<br/><small>Decision</small>"]:::neutral
    n250["The voice the person chose<br/><small>Function</small>"]:::held
    n251["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n252["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n253["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n254["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n255["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n256["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n257["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n258["Light of the stage<br/><small>Decision</small>"]:::neutral
    n259["Views of the stage<br/><small>Decision</small>"]:::neutral
    n260["three.js<br/><small>Package</small>"]:::held
    n261["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n262["commands<br/><small>Package</small>"]:::neutral
    n263["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n264["documents<br/><small>Package</small>"]:::neutral
    n265["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n266["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n16
  n0 -->|Depends on| n9
  n0 -->|Depends on| n82
  n0 -->|Depends on| n118
  n0 -->|Depends on| n246
  n0 -->|Depends on| n64
  n0 -->|Depends on| n17
  n1 -->|Implements| n14
  n1 -->|Depends on| n76
  n1 -->|Depends on| n77
  n3 -->|Chooses| n1
  n3 -->|In| n13
  n3 -->|In| n18
  n4 -->|Serves| n137
  n4 -->|Serves| n135
  n4 -->|Depends on| n88
  n4 -->|Depends on| n85
  n4 -->|Depends on| n90
  n4 -->|Depends on| n70
  n4 -->|Depends on| n69
  n4 -->|Depends on| n83
  n4 -->|Depends on| n84
  n5 -->|Chooses| n0
  n5 -->|Chooses| n255
  n5 -->|Chooses| n253
  n5 -->|In| n13
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n83
  n7 -->|Styles| n117
  n7 -->|Styles| n247
  n7 -->|Styles| n65
  n8 -->|Delivers| n15
  n8 -->|For| n13
  n8 -->|Written in| n87
  n8 -->|Styled by| n7
  n8 -->|Serves| n137
  n10 -->|Serves| n137
  n10 -->|Part of| n15
  n10 -->|Depends on| n16
  n10 -->|Depends on| n14
  n10 -->|Depends on| n4
  n10 -->|Depends on| n85
  n10 -->|Depends on| n119
  n10 -->|Depends on| n248
  n10 -->|Depends on| n245
  n10 -->|Depends on| n68
  n10 -->|Depends on| n67
  n15 -->|Deployed in| n13
  n20 -->|Refines| n137
  n20 -->|Depends on| n39
  n21 -->|Accepts| n20
  n22 -->|Refines| n137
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
  n26 -->|Serves| n137
  n26 -->|Depends on| n24
  n26 -->|Depends on| n40
  n26 -->|Depends on| n39
  n27 -->|Refines| n137
  n27 -->|Depends on| n40
  n27 -->|Depends on| n39
  n27 -->|Depends on| n25
  n28 -->|Accepts| n27
  n29 -->|Refines| n137
  n29 -->|Depends on| n40
  n29 -->|Depends on| n39
  n30 -->|Accepts| n29
  n31 -->|Refines| n137
  n31 -->|Depends on| n57
  n31 -->|Depends on| n39
  n31 -->|Depends on| n46
  n32 -->|Accepts| n31
  n34 -->|Refines| n137
  n35 -->|Accepts| n34
  n37 -->|Refines| n137
  n37 -->|Refines| n131
  n37 -->|Depends on| n31
  n37 -->|Depends on| n22
  n38 -->|Accepts| n37
  n39 -->|Serves| n137
  n41 -->|Refines| n137
  n41 -->|Depends on| n24
  n41 -->|Depends on| n40
  n41 -->|Depends on| n39
  n41 -->|Depends on| n26
  n41 -->|Depends on| n59
  n41 -->|Depends on| n33
  n42 -->|Accepts| n41
  n44 -->|Refines| n137
  n44 -->|Refines| n131
  n44 -->|Depends on| n31
  n44 -->|Depends on| n22
  n44 -->|Depends on| n54
  n44 -->|Depends on| n43
  n44 -->|Depends on| n46
  n44 -->|Depends on| n56
  n45 -->|Accepts| n44
  n47 -->|Refines| n137
  n47 -->|Depends on| n46
  n48 -->|Accepts| n47
  n49 -->|Refines| n137
  n49 -->|Depends on| n39
  n49 -->|Depends on| n51
  n49 -->|Depends on| n46
  n50 -->|Accepts| n49
  n52 -->|Refines| n137
  n52 -->|Depends on| n24
  n52 -->|Depends on| n39
  n52 -->|Depends on| n59
  n53 -->|Accepts| n52
  n54 -->|Refines| n137
  n54 -->|Depends on| n24
  n54 -->|Depends on| n39
  n54 -->|Depends on| n46
  n55 -->|Accepts| n54
  n57 -->|Refines| n137
  n57 -->|Depends on| n24
  n57 -->|Depends on| n39
  n58 -->|Accepts| n57
  n59 -->|Refines| n137
  n59 -->|Depends on| n39
  n59 -->|Depends on| n36
  n60 -->|Accepts| n59
  n61 -->|Refines| n137
  n61 -->|Depends on| n31
  n61 -->|Depends on| n22
  n61 -->|Depends on| n39
  n62 -->|Accepts| n61
  n63 -->|Serves| n137
  n63 -->|Depends on| n61
  n63 -->|Depends on| n71
  n63 -->|Depends on| n34
  n63 -->|Depends on| n92
  n63 -->|Depends on| n91
  n65 -->|Serves| n137
  n65 -->|Depends on| n88
  n65 -->|Depends on| n85
  n65 -->|Depends on| n90
  n65 -->|Depends on| n83
  n65 -->|Depends on| n84
  n65 -->|Depends on| n74
  n65 -->|Depends on| n71
  n66 -->|Serves| n137
  n66 -->|Depends on| n73
  n66 -->|Depends on| n74
  n68 -->|Serves| n137
  n68 -->|Depends on| n16
  n68 -->|Depends on| n65
  n68 -->|Depends on| n66
  n68 -->|Depends on| n63
  n68 -->|Depends on| n67
  n68 -->|Depends on| n119
  n71 -->|Refines| n137
  n72 -->|Accepts| n71
  n74 -->|Refines| n137
  n74 -->|Depends on| n73
  n75 -->|Accepts| n74
  n76 -->|Languages offered| n70
  n76 -->|Serves| n137
  n77 -->|Languages offered| n70
  n77 -->|Serves| n137
  n79 -->|Refines| n137
  n79 -->|Depends on| n78
  n80 -->|Accepts| n79
  n83 -->|Serves| n137
  n83 -->|Depends on| n24
  n83 -->|Depends on| n81
  n83 -->|Depends on| n82
  n84 -->|Serves| n137
  n84 -->|Depends on| n31
  n84 -->|Depends on| n22
  n85 -->|Serves| n135
  n85 -->|Depends on| n70
  n85 -->|Depends on| n132
  n85 -->|Depends on| n89
  n88 -->|Serves| n135
  n88 -->|Depends on| n92
  n88 -->|Depends on| n91
  n88 -->|Depends on| n85
  n90 -->|Serves| n135
  n90 -->|Depends on| n88
  n90 -->|Depends on| n85
  n91 -->|Written in| n86
  n91 -->|Translates| n92
  n92 -->|Written in| n87
  n94 -->|Refines| n137
  n94 -->|Depends on| n39
  n94 -->|Depends on| n49
  n94 -->|Depends on| n20
  n94 -->|Depends on| n93
  n94 -->|Depends on| n51
  n95 -->|Accepts| n94
  n96 -->|Serves| n137
  n96 -->|Depends on| n94
  n96 -->|Depends on| n88
  n96 -->|Depends on| n90
  n98 -->|Serves| n137
  n99 -->|Serves| n137
  n100 -->|Serves| n137
  n101 -->|Serves| n137
  n102 -->|Serves| n137
  n103 -->|Serves| n137
  n104 -->|Serves| n137
  n105 -->|Serves| n137
  n107 -->|Refines| n130
  n107 -->|Depends on| n79
  n108 -->|Accepts| n107
  n109 -->|Refines| n130
  n109 -->|Depends on| n106
  n110 -->|Accepts| n109
  n111 -->|Refines| n130
  n112 -->|Accepts| n111
  n113 -->|Refines| n130
  n114 -->|Accepts| n113
  n115 -->|Refines| n130
  n116 -->|Accepts| n115
  n117 -->|Serves| n137
  n117 -->|Serves| n130
  n117 -->|Depends on| n115
  n117 -->|Depends on| n109
  n117 -->|Depends on| n113
  n117 -->|Depends on| n22
  n117 -->|Depends on| n96
  n117 -->|Depends on| n47
  n117 -->|Depends on| n97
  n117 -->|Depends on| n88
  n117 -->|Depends on| n85
  n117 -->|Depends on| n90
  n117 -->|Depends on| n69
  n119 -->|Serves| n137
  n119 -->|Depends on| n16
  n119 -->|Depends on| n11
  n119 -->|Depends on| n250
  n119 -->|Depends on| n242
  n119 -->|Depends on| n120
  n119 -->|Depends on| n117
  n119 -->|Depends on| n88
  n119 -->|Depends on| n85
  n119 -->|Depends on| n90
  n119 -->|Depends on| n259
  n120 -->|Serves| n137
  n120 -->|Serves| n130
  n120 -->|Depends on| n128
  n120 -->|Depends on| n31
  n120 -->|Depends on| n111
  n120 -->|Depends on| n107
  n121 -->|Serves| n130
  n121 -->|Applied by| n128
  n121 -->|Applied by| n111
  n122 -->|Serves| n131
  n122 -->|Applied by| n76
  n122 -->|Applied by| n14
  n122 -->|Applied by| n3
  n123 -->|Serves| n130
  n123 -->|Applied by| n241
  n124 -->|Serves| n135
  n124 -->|Applied by| n70
  n124 -->|Applied by| n132
  n125 -->|Serves| n137
  n125 -->|Applied by| n15
  n125 -->|Applied by| n8
  n125 -->|Applied by| n193
  n125 -->|Applied by| n5
  n126 -->|Serves| n137
  n126 -->|Applied by| n148
  n127 -->|Serves| n137
  n127 -->|Applied by| n136
  n127 -->|Applied by| n119
  n128 -->|Refines| n130
  n128 -->|Depends on| n134
  n129 -->|Accepts| n128
  n132 -->|Refines| n135
  n133 -->|Accepts| n132
  n138 -->|Verifies| n4
  n138 -->|Verifies| n90
  n138 -->|Verifies| n88
  n138 -->|Verifies| n65
  n138 -->|Verifies| n120
  n138 -->|Verifies| n117
  n138 -->|Verifies| n63
  n138 -->|Verifies| n250
  n138 -->|Verifies| n247
  n138 -->|Verifies| n39
  n138 -->|In| n18
  n138 -->|Depends on| n4
  n138 -->|Depends on| n90
  n138 -->|Depends on| n88
  n138 -->|Depends on| n39
  n138 -->|Depends on| n65
  n138 -->|Depends on| n120
  n138 -->|Depends on| n117
  n138 -->|Depends on| n63
  n138 -->|Depends on| n250
  n138 -->|Depends on| n247
  n138 -->|Depends on| n74
  n138 -->|Depends on| n76
  n138 -->|Depends on| n77
  n138 -->|Depends on| n67
  n138 -->|Depends on| n142
  n138 -->|Depends on| n69
  n138 -->|Depends on| n87
  n138 -->|Depends on| n91
  n138 -->|Depends on| n92
  n138 -->|Depends on| n143
  n139 -->|Verifies| n120
  n139 -->|Verifies| n117
  n139 -->|Verifies| n119
  n139 -->|Verifies| n22
  n139 -->|Verifies| n54
  n139 -->|Verifies| n52
  n139 -->|Verifies| n41
  n139 -->|Verifies| n29
  n139 -->|Verifies| n27
  n139 -->|Verifies| n39
  n139 -->|Verifies| n31
  n139 -->|Verifies| n57
  n139 -->|Verifies| n59
  n139 -->|Verifies| n26
  n139 -->|In| n18
  n139 -->|Depends on| n10
  n139 -->|Depends on| n19
  n139 -->|Depends on| n156
  n139 -->|Depends on| n54
  n139 -->|Depends on| n56
  n139 -->|Depends on| n40
  n139 -->|Depends on| n91
  n139 -->|Depends on| n154
  n140 -->|Verifies| n68
  n140 -->|Verifies| n10
  n140 -->|In| n18
  n140 -->|Depends on| n10
  n140 -->|Depends on| n19
  n140 -->|Depends on| n145
  n140 -->|Depends on| n143
  n141 -->|Verifies| n66
  n141 -->|Verifies| n63
  n141 -->|Verifies| n74
  n141 -->|Verifies| n71
  n141 -->|Verifies| n61
  n141 -->|Verifies| n120
  n141 -->|Verifies| n117
  n141 -->|In| n18
  n141 -->|Depends on| n66
  n141 -->|Depends on| n63
  n141 -->|Depends on| n120
  n141 -->|Depends on| n117
  n141 -->|Depends on| n76
  n141 -->|Depends on| n74
  n141 -->|Depends on| n54
  n141 -->|Depends on| n56
  n141 -->|Depends on| n40
  n141 -->|Depends on| n145
  n141 -->|Depends on| n154
  n143 -->|Written in| n86
  n144 -->|Depends on| n155
  n146 -->|Verifies| n68
  n146 -->|Verifies| n65
  n146 -->|Verifies| n66
  n146 -->|Verifies| n63
  n146 -->|Verifies| n119
  n146 -->|Verifies| n120
  n146 -->|Verifies| n117
  n146 -->|Verifies| n111
  n146 -->|Verifies| n107
  n146 -->|Verifies| n250
  n146 -->|Verifies| n152
  n146 -->|In| n18
  n146 -->|Depends on| n10
  n146 -->|Depends on| n19
  n146 -->|Depends on| n12
  n146 -->|Depends on| n67
  n146 -->|Depends on| n145
  n146 -->|Depends on| n40
  n146 -->|Depends on| n91
  n146 -->|Depends on| n154
  n147 -->|Verifies| n10
  n147 -->|Verifies| n4
  n147 -->|Verifies| n85
  n147 -->|Verifies| n88
  n147 -->|Verifies| n83
  n147 -->|Verifies| n84
  n147 -->|Verifies| n1
  n147 -->|Verifies| n144
  n147 -->|Verifies| n153
  n147 -->|In| n18
  n147 -->|Depends on| n10
  n147 -->|Depends on| n19
  n147 -->|Depends on| n89
  n147 -->|Depends on| n86
  n147 -->|Depends on| n87
  n147 -->|Depends on| n91
  n147 -->|Depends on| n92
  n147 -->|Depends on| n154
  n147 -->|Depends on| n76
  n147 -->|Depends on| n77
  n148 -->|Chooses| n153
  n148 -->|Chooses| n152
  n148 -->|Chooses| n144
  n148 -->|In| n18
  n149 -->|Verifies| n10
  n149 -->|Verifies| n119
  n149 -->|Verifies| n120
  n149 -->|Verifies| n117
  n149 -->|Verifies| n96
  n149 -->|Verifies| n94
  n149 -->|Verifies| n242
  n149 -->|In| n18
  n149 -->|Depends on| n10
  n149 -->|Depends on| n19
  n149 -->|Depends on| n67
  n149 -->|Depends on| n145
  n149 -->|Depends on| n91
  n149 -->|Depends on| n154
  n149 -->|Depends on| n76
  n149 -->|Depends on| n89
  n150 -->|Verifies| n248
  n150 -->|Verifies| n247
  n150 -->|Verifies| n245
  n150 -->|Verifies| n250
  n150 -->|Verifies| n243
  n150 -->|Verifies| n235
  n150 -->|Verifies| n10
  n150 -->|In| n18
  n150 -->|Depends on| n10
  n150 -->|Depends on| n19
  n150 -->|Depends on| n245
  n150 -->|Depends on| n157
  n150 -->|Depends on| n91
  n150 -->|Depends on| n154
  n151 -->|Verifies| n119
  n151 -->|Verifies| n120
  n151 -->|Verifies| n117
  n151 -->|Verifies| n10
  n151 -->|In| n18
  n151 -->|Depends on| n10
  n151 -->|Depends on| n19
  n151 -->|Depends on| n156
  n151 -->|Depends on| n91
  n151 -->|Depends on| n86
  n151 -->|Depends on| n154
  n152 -->|Implements| n11
  n152 -->|Implements| n12
  n153 -->|Implements| n16
  n153 -->|Implements| n19
  n154 -->|Written in| n86
  n159 -->|Serves| n137
  n160 -->|Serves| n137
  n161 -->|Serves| n137
  n162 -->|Checks| n191
  n162 -->|Signed by| n213
  n163 -->|Chooses| n186
  n163 -->|In| n176
  n165 -->|Serves| n137
  n166 -->|Serves| n137
  n167 -->|Reviews| n76
  n167 -->|Reviews| n77
  n167 -->|By the role| n232
  n168 -->|Serves| n131
  n169 -->|Serves| n137
  n170 -->|Written in| n86
  n171 -->|Serves| n137
  n171 -->|Depends on| n208
  n171 -->|Depends on| n213
  n172 -->|Requires| n209
  n172 -->|Deployed by| n228
  n172 -->|Programs assembled for| n176
  n172 -->|Follows the policy| n229
  n173 -->|Written in| n86
  n174 -->|Ships| n233
  n174 -->|Follows the policy| n180
  n175 -->|Serves| n137
  n177 -->|Verifies| n188
  n178 -->|Serves| n137
  n178 -->|Applied by| n234
  n178 -->|Applied by| n177
  n179 -->|Serves| n137
  n179 -->|Applied by| n189
  n180 -->|Its obligations| n212
  n181 -->|Checks| n191
  n181 -->|Signed by| n195
  n181 -->|Verifies| n253
  n182 -->|In| n176
  n183 -->|Ships| n191
  n183 -->|Programs assembled for| n176
  n183 -->|Follows the policy| n231
  n184 -->|Verifies| n185
  n184 -->|Verifies| n194
  n184 -->|In| n18
  n184 -->|Depends on| n185
  n184 -->|Depends on| n191
  n184 -->|Depends on| n194
  n184 -->|Depends on| n226
  n184 -->|Depends on| n70
  n184 -->|Depends on| n225
  n184 -->|Depends on| n221
  n184 -->|Depends on| n222
  n185 -->|Serves| n137
  n185 -->|Part of| n199
  n185 -->|Depends on| n191
  n185 -->|Depends on| n70
  n185 -->|Depends on| n194
  n185 -->|Depends on| n192
  n185 -->|Depends on| n226
  n186 -->|Serves| n137
  n186 -->|Depends on| n198
  n188 -->|Depends on| n187
  n189 -->|In| n176
  n190 -->|Serves| n137
  n191 -->|Produced by| n8
  n193 -->|Checks| n191
  n193 -->|Run by| n185
  n193 -->|Verifies| n0
  n193 -->|Verifies| n255
  n194 -->|Serves| n137
  n194 -->|Depends on| n9
  n194 -->|Depends on| n64
  n194 -->|Depends on| n118
  n196 -->|Serves| n137
  n196 -->|Part of| n199
  n196 -->|Depends on| n191
  n196 -->|Depends on| n227
  n196 -->|Depends on| n226
  n197 -->|Verifies| n196
  n197 -->|In| n18
  n197 -->|Depends on| n196
  n197 -->|Depends on| n191
  n197 -->|Depends on| n227
  n197 -->|Depends on| n225
  n197 -->|Depends on| n221
  n199 -->|Deployed in| n176
  n200 -->|Ships| n191
  n200 -->|Requires| n177
  n200 -->|Deployed by| n196
  n200 -->|Programs assembled for| n176
  n200 -->|Follows the policy| n201
  n201 -->|Its obligations| n166
  n201 -->|Its obligations| n207
  n201 -->|Its obligations| n218
  n201 -->|Its obligations| n190
  n201 -->|Its obligations| n175
  n203 -->|Amends| n202
  n204 -->|Runs elsewhere| n200
  n205 -->|Runs elsewhere| n200
  n205 -->|Then runs, each once the one before shipped| n211
  n205 -->|Its writer's settings| n202
  n205 -->|Makes available, once shipped| n191
  n206 -->|Serves| n137
  n207 -->|Serves| n137
  n209 -->|Run by| n217
  n210 -->|Its obligations| n159
  n210 -->|Its obligations| n165
  n210 -->|Its obligations| n206
  n210 -->|Its obligations| n169
  n210 -->|Its obligations| n168
  n210 -->|Its obligations| n161
  n210 -->|Its obligations| n218
  n210 -->|Its obligations| n190
  n210 -->|Its obligations| n175
  n211 -->|Ships| n191
  n211 -->|Requires| n177
  n211 -->|Deployed by| n196
  n211 -->|Programs assembled for| n176
  n211 -->|Follows the policy| n210
  n212 -->|Serves| n137
  n215 -->|Amends| n214
  n216 -->|Runs elsewhere| n174
  n216 -->|Its writer's settings| n214
  n217 -->|Serves| n137
  n217 -->|Part of| n199
  n217 -->|Depends on| n198
  n217 -->|Depends on| n171
  n217 -->|Depends on| n173
  n218 -->|Serves| n137
  n219 -->|Ships| n205
  n219 -->|Ships| n204
  n219 -->|Ships| n216
  n220 -->|Serves| n137
  n220 -->|Applied by| n186
  n220 -->|Applied by| n163
  n221 -->|Written in| n86
  n222 -->|Written in| n86
  n223 -->|In| n18
  n224 -->|Serves| n131
  n224 -->|Serves| n137
  n224 -->|Applied by| n200
  n224 -->|Applied by| n211
  n224 -->|Applied by| n193
  n224 -->|Applied by| n181
  n224 -->|Applied by| n167
  n224 -->|Applied by| n185
  n224 -->|Applied by| n196
  n224 -->|Applied by| n164
  n224 -->|Applied by| n158
  n224 -->|Applied by| n205
  n224 -->|Applied by| n204
  n224 -->|Applied by| n219
  n224 -->|Applied by| n182
  n224 -->|Applied by| n223
  n226 -->|Written in| n86
  n228 -->|Serves| n137
  n228 -->|Part of| n199
  n228 -->|Depends on| n198
  n228 -->|Depends on| n171
  n228 -->|Depends on| n173
  n229 -->|Its obligations| n207
  n230 -->|Verifies| n217
  n230 -->|Verifies| n228
  n230 -->|Verifies| n171
  n230 -->|In| n18
  n230 -->|Depends on| n217
  n230 -->|Depends on| n228
  n230 -->|Depends on| n171
  n230 -->|Depends on| n208
  n230 -->|Depends on| n173
  n230 -->|Depends on| n170
  n230 -->|Depends on| n222
  n231 -->|Its obligations| n160
  n234 -->|Chooses| n188
  n234 -->|In| n176
  n235 -->|Refines| n130
  n235 -->|Depends on| n238
  n236 -->|Accepts| n235
  n237 -->|Serves| n130
  n239 -->|Refines| n130
  n239 -->|Depends on| n238
  n240 -->|Accepts| n239
  n241 -->|In| n13
  n241 -->|In| n18
  n242 -->|Serves| n137
  n242 -->|Depends on| n89
  n243 -->|Refines| n130
  n243 -->|Depends on| n238
  n243 -->|Depends on| n249
  n244 -->|Accepts| n243
  n245 -->|Serves| n130
  n245 -->|Depends on| n237
  n245 -->|Depends on| n239
  n247 -->|Serves| n130
  n247 -->|Serves| n137
  n247 -->|Depends on| n88
  n247 -->|Depends on| n85
  n248 -->|Serves| n130
  n248 -->|Serves| n137
  n248 -->|Depends on| n16
  n248 -->|Depends on| n245
  n248 -->|Depends on| n250
  n248 -->|Depends on| n247
  n248 -->|Depends on| n235
  n248 -->|Depends on| n243
  n248 -->|Depends on| n134
  n250 -->|Serves| n137
  n250 -->|Depends on| n251
  n253 -->|Implements| n11
  n253 -->|Depends on| n252
  n255 -->|Implements| n17
  n255 -->|Uses| n260
  n255 -->|Uses| n261
  n255 -->|Depends on| n256
  n255 -->|Depends on| n258
  n255 -->|Depends on| n259
  n255 -->|Depends on| n257
  n262 -->|Serves| n137
  n263 -->|In| n176
  n264 -->|Serves| n137
  n265 -->|In| n13
  n266 -->|Serves| n137
  n266 -->|Applied by| n263
  n266 -->|Applied by| n265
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
  n76 -.->|Depends on| n134
  n77 -.->|Depends on| n69
  n77 -.->|Depends on| n128
  n77 -.->|Depends on| n79
  n77 -.->|Depends on| n34
  n77 -.->|Depends on| n74
  n95 -.->|Depends on| n31
  n95 -.->|Depends on| n22
  n95 -.->|Depends on| n20
  n159 -.->|Depends on| n200
  n160 -.->|Depends on| n211
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n203,n215,n254 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
