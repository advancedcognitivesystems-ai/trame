# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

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
    n23["Criteria of the body between two poses, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n24["Criteria of the body between two poses<br/><small>Acceptance criteria</small>"]:::held
    n25["Measures of the body<br/><small>Decision</small>"]:::neutral
    n26["How a foot's way is read<br/><small>Decision</small>"]:::neutral
    n27["A foot from its angles<br/><small>Function</small>"]:::held
    n28["A foot on its way<br/><small>Requirement</small>"]:::held
    n29["Criteria of a foot on its way, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n30["Criteria of a foot on its way<br/><small>Acceptance criteria</small>"]:::held
    n31["A hand on its way<br/><small>Requirement</small>"]:::held
    n32["Criteria of a hand on its way<br/><small>Acceptance criteria</small>"]:::held
    n33["A pose ready to move<br/><small>Requirement</small>"]:::held
    n34["Criteria of a pose ready to move<br/><small>Acceptance criteria</small>"]:::held
    n35["A knee kept above the mat<br/><small>Decision</small>"]:::neutral
    n36["Legs apart<br/><small>Requirement</small>"]:::held
    n37["Criteria of legs apart<br/><small>Acceptance criteria</small>"]:::held
    n38["How far a limb keeps from flat<br/><small>Decision</small>"]:::neutral
    n39["Every limb reaches<br/><small>Requirement</small>"]:::held
    n40["Criteria of every limb that reaches<br/><small>Acceptance criteria</small>"]:::held
    n41["The space of the mat<br/><small>Function</small>"]:::held
    n42["How a body moves<br/><small>Decision</small>"]:::neutral
    n43["A leg on its foot<br/><small>Requirement</small>"]:::held
    n44["Criteria of a leg on its foot, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n45["Criteria of a leg on its foot<br/><small>Acceptance criteria</small>"]:::held
    n46["The points of a rest<br/><small>Decision</small>"]:::neutral
    n47["A pose rests on what it names<br/><small>Requirement</small>"]:::held
    n48["Criteria of a pose that rests on what it names<br/><small>Acceptance criteria</small>"]:::held
    n49["Criteria of a pose that rests on what it names, for what has no side<br/><small>Acceptance criteria</small>"]:::held
    n50["The names of the sides<br/><small>Decision</small>"]:::neutral
    n51["The legs in front and behind<br/><small>Requirement</small>"]:::held
    n52["Criteria of the legs in front and behind<br/><small>Acceptance criteria</small>"]:::held
    n53["Where a spot is<br/><small>Requirement</small>"]:::held
    n54["Criteria of where a spot is<br/><small>Acceptance criteria</small>"]:::held
    n55["Where a spot of the body is<br/><small>Decision</small>"]:::neutral
    n56["A leg that steps<br/><small>Requirement</small>"]:::held
    n57["Criteria of a leg that steps, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n58["Criteria of a leg that steps<br/><small>Acceptance criteria</small>"]:::held
    n59["The heights of the body's surface<br/><small>Requirement</small>"]:::held
    n60["Criteria of the heights of the body's surface<br/><small>Acceptance criteria</small>"]:::held
    n61["Touching the floor<br/><small>Decision</small>"]:::neutral
    n62["The trunk from its angles<br/><small>Requirement</small>"]:::held
    n63["Criteria of the trunk from its angles<br/><small>Acceptance criteria</small>"]:::held
    n64["A limb reaches its end<br/><small>Requirement</small>"]:::held
    n65["Criteria of a limb that reaches its end, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n66["Criteria of a limb that reaches its end<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph composing["Poselia · Composing"]
    n67["Rising on a breath in<br/><small>Requirement</small>"]:::held
    n68["Criteria of rising on a breath in<br/><small>Acceptance criteria</small>"]:::held
    n69["A sequence composed<br/><small>Function</small>"]:::held
    n70["Names of the composer<br/><small>Decision</small>"]:::neutral
    n71["The composer<br/><small>Function</small>"]:::held
    n72["A sequence drawn by lot<br/><small>Function</small>"]:::held
    n73["What a composed practice holds<br/><small>Decision</small>"]:::neutral
    n74["Show the composer<br/><small>Function</small>"]:::held
  end
  subgraph content["Poselia · Content"]
    n75["Placeholders of a cue<br/><small>Decision</small>"]:::neutral
    n76["Languages offered<br/><small>Decision</small>"]:::neutral
    n77["Where the leading leg goes<br/><small>Requirement</small>"]:::held
    n78["Criteria of where the leading leg goes<br/><small>Acceptance criteria</small>"]:::held
    n79["The ways between levels<br/><small>Decision</small>"]:::neutral
    n80["A sequence that makes sense<br/><small>Requirement</small>"]:::held
    n81["Criteria of a sequence that makes sense<br/><small>Acceptance criteria</small>"]:::held
    n82["Poses<br/><small>Dataset</small>"]:::unknown
    n83["Sequences<br/><small>Dataset</small>"]:::unknown
    n84["How fast a voice speaks<br/><small>Decision</small>"]:::neutral
    n85["How long words take to say<br/><small>Requirement</small>"]:::held
    n86["Criteria of how long words take to say<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph drawing["Poselia · Drawings"]
    n87["Frame of a drawing<br/><small>Decision</small>"]:::neutral
    n88["Parts of a drawing<br/><small>Decision</small>"]:::neutral
    n89["The drawing of a pose<br/><small>Function</small>"]:::held
    n90["The body of a pose<br/><small>Function</small>"]:::held
  end
  subgraph language["Poselia · Language"]
    n91["The app's language<br/><small>Function</small>"]:::held
    n92["English<br/><small>Decision</small>"]:::neutral
    n93["French<br/><small>Decision</small>"]:::neutral
    n94["Words of the interface<br/><small>Function</small>"]:::held
    n95["Names of the preferences<br/><small>Decision</small>"]:::neutral
    n96["A text in the app's language<br/><small>Function</small>"]:::held
    n97["Words in English<br/><small>Message catalog</small>"]:::neutral
    n98["Words in French<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph marks["Poselia · Landmarks"]
    n99["How landmarks are drawn<br/><small>Decision</small>"]:::neutral
    n100["A landmark on the body<br/><small>Requirement</small>"]:::held
    n101["Criteria of a landmark on the body<br/><small>Acceptance criteria</small>"]:::held
    n102["Criteria of a landmark on the body, for its lines<br/><small>Acceptance criteria</small>"]:::held
    n103["The landmarks of a pose<br/><small>Function</small>"]:::held
    n104["When the landmarks are drawn<br/><small>Decision</small>"]:::neutral
  end
  subgraph packages["Poselia · Packages"]
    n105["Continuous integration<br/><small>Package</small>"]:::neutral
    n106["Data<br/><small>Package</small>"]:::neutral
    n107["Geometry<br/><small>Package</small>"]:::neutral
    n108["The judgment<br/><small>Package</small>"]:::neutral
    n109["Trame<br/><small>Package</small>"]:::neutral
    n110["The questions of the machine<br/><small>Package</small>"]:::neutral
    n111["The people of the repository<br/><small>Package</small>"]:::neutral
    n112["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n113["How a movement eases<br/><small>Decision</small>"]:::neutral
    n114["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n115["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n116["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n117["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n118["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n119["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n120["How full the lungs are<br/><small>Requirement</small>"]:::held
    n121["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n122["Where a practice is<br/><small>Requirement</small>"]:::held
    n123["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n124["The moment of a practice<br/><small>Function</small>"]:::held
    n125["Names of the player<br/><small>Decision</small>"]:::neutral
    n126["Play a practice<br/><small>Function</small>"]:::held
    n127["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n128["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n129["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n130["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n131["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n132["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n133["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n134["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n135["The breath of a moment<br/><small>Requirement</small>"]:::held
    n136["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n137["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n138["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n139["The language of the app<br/><small>Requirement</small>"]:::held
    n140["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n141["Criteria of the language of the app, when nothing is offered<br/><small>Acceptance criteria</small>"]:::held
    n142["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n143["In the person's language<br/><small>Goal</small>"]:::neutral
    n144["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n145["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n146["At the edges<br/><small>Scenario</small>"]:::held
    n147["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n148["What was composed stays<br/><small>Scenario</small>"]:::held
    n149["What the scenarios check of the landmarks, decided otherwise<br/><small>Message catalog</small>"]:::neutral
    n150["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n151["Cases at the edges<br/><small>Decision</small>"]:::neutral
    n152["What the scenarios check at the edges<br/><small>Message catalog</small>"]:::neutral
    n153["The device's languages, given<br/><small>Function</small>"]:::held
    n154["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n155["Holding the poses<br/><small>Scenario</small>"]:::held
    n156["The language of the home page<br/><small>Scenario</small>"]:::held
    n157["The app in memory<br/><small>Technical choice</small>"]:::held
    n158["Landmarks where nobody wants them<br/><small>Scenario</small>"]:::held
    n159["Learning a sequence<br/><small>Scenario</small>"]:::held
    n160["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n161["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n162["A bowl that counts<br/><small>Function</small>"]:::held
    n163["A screen that records<br/><small>Function</small>"]:::held
    n164["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n165["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n166["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n167["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n168["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n169["After the preview<br/><small>Obligation</small>"]:::neutral
    n170["After the public version<br/><small>Obligation</small>"]:::neutral
    n171["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n172["Approved for the public<br/><small>Check</small>"]:::unknown
    n173["What a run on GitHub recorded, brought back<br/><small>Technical choice</small>"]:::unknown
    n174["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n175["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n176["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n177["The content, reviewed<br/><small>Review</small>"]:::unknown
    n178["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n179["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n180["What the environment's scenario checks<br/><small>Message catalog</small>"]:::neutral
    n181["The environment, as decided<br/><small>Function</small>"]:::held
    n182["What the scenarios of the public environment check at the edges<br/><small>Message catalog</small>"]:::neutral
    n183["What GitHub does at the edges, in the scenarios<br/><small>Decision</small>"]:::neutral
    n184["The public environment, set<br/><small>Shipment</small>"]:::unknown
    n185["What the environment's programs say<br/><small>Message catalog</small>"]:::neutral
    n186["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n187["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n188["A machine<br/><small>Environment</small>"]:::neutral
    n189["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
    n190["The machine is asked first<br/><small>Architecture decision</small>"]:::unknown
    n191["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n192["How a change merges<br/><small>Policy</small>"]:::neutral
    n193["Merging no longer said in the settings<br/><small>Removal</small>"]:::neutral
    n194["On a phone<br/><small>Check</small>"]:::unknown
    n195["On the machine<br/><small>Technical choice</small>"]:::unknown
    n196["On the repository's site<br/><small>Shipment</small>"]:::unknown
    n197["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n198["Open the page<br/><small>Entry point</small>"]:::held
    n199["Where Poselia's runs are brought back from<br/><small>Function</small>"]:::unknown
    n200["The machines Poselia is shipped from<br/><small>Decision</small>"]:::neutral
    n201["What the machine runs, for Poselia<br/><small>Function</small>"]:::unknown
    n202["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n203["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n204["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n205["How the page is opened<br/><small>Decision</small>"]:::neutral
    n206["The page opens<br/><small>Check</small>"]:::unknown
    n207["What the page is asked<br/><small>Function</small>"]:::held
    n208["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n209["Place the page<br/><small>Entry point</small>"]:::held
    n210["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n211["Poselia's repository<br/><small>Decision</small>"]:::neutral
    n212["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n213["A preview<br/><small>Shipment</small>"]:::unknown
    n214["The way of a preview<br/><small>Policy</small>"]:::neutral
    n215["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n216["D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia<br/><small>Amendment</small>"]:::neutral
    n217["The preview's script<br/><small>Artefact</small>"]:::unknown
    n218["The preview's workflow<br/><small>Artefact</small>"]:::unknown
    n219["The product holds<br/><small>Obligation</small>"]:::neutral
    n220["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n221["Where the public version is shipped from on GitHub<br/><small>Decision</small>"]:::neutral
    n222["The public environment, read<br/><small>Check</small>"]:::unknown
    n223["The way of a public version<br/><small>Policy</small>"]:::neutral
    n224["A public version<br/><small>Shipment</small>"]:::unknown
    n225["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n226["Who publishes Poselia<br/><small>Role</small>"]:::neutral
    n227["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n228["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n229["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n230["Read the public environment<br/><small>Entry point</small>"]:::held
    n231["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n232["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n233["The evidence of a run on GitHub comes back<br/><small>Architecture decision</small>"]:::unknown
    n234["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n235["What the scenarios of the SDLC check at the edges<br/><small>Message catalog</small>"]:::neutral
    n236["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n237["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n238["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n239["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n240["Where the page is served<br/><small>Decision</small>"]:::neutral
    n241["Set the public environment<br/><small>Entry point</small>"]:::held
    n242["The way of a setting<br/><small>Policy</small>"]:::neutral
    n243["The public environment is set as decided<br/><small>Scenario</small>"]:::held
    n244["The way of the site<br/><small>Policy</small>"]:::neutral
    n245["A teacher who practises<br/><small>Role</small>"]:::neutral
    n246["Poselia<br/><small>Artefact</small>"]:::unknown
    n247["What the machine must have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n248["A phase set by the person<br/><small>Requirement</small>"]:::held
    n249["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n250["The person's breath, kept<br/><small>Entity</small>"]:::held
    n251["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n252["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n253["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n254["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n255["The landmarks the person chose<br/><small>Function</small>"]:::held
    n256["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n257["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n258["Criteria of a breath measured by tapping, with one breath out less<br/><small>Acceptance criteria</small>"]:::held
    n259["The person's breath<br/><small>Function</small>"]:::held
    n260["Names of the settings<br/><small>Decision</small>"]:::neutral
    n261["The settings view<br/><small>Function</small>"]:::held
    n262["Show the settings<br/><small>Function</small>"]:::held
    n263["Tapping<br/><small>Decision</small>"]:::neutral
    n264["The voice the person chose<br/><small>Function</small>"]:::held
    n265["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n266["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n267["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n268["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n269["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n270["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n271["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n272["Light of the stage<br/><small>Decision</small>"]:::neutral
    n273["Views of the stage<br/><small>Decision</small>"]:::neutral
    n274["three.js<br/><small>Package</small>"]:::held
    n275["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n276["commands<br/><small>Package</small>"]:::neutral
    n277["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n278["documents<br/><small>Package</small>"]:::neutral
    n279["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n280["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n16
  n0 -->|Depends on| n9
  n0 -->|Depends on| n88
  n0 -->|Depends on| n125
  n0 -->|Depends on| n260
  n0 -->|Depends on| n70
  n0 -->|Depends on| n17
  n1 -->|Implements| n14
  n1 -->|Depends on| n82
  n1 -->|Depends on| n83
  n3 -->|Chooses| n1
  n3 -->|In| n13
  n3 -->|In| n18
  n4 -->|Serves| n145
  n4 -->|Serves| n143
  n4 -->|Depends on| n94
  n4 -->|Depends on| n91
  n4 -->|Depends on| n96
  n4 -->|Depends on| n76
  n4 -->|Depends on| n75
  n4 -->|Depends on| n89
  n4 -->|Depends on| n90
  n5 -->|Chooses| n0
  n5 -->|Chooses| n269
  n5 -->|Chooses| n267
  n5 -->|In| n13
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n89
  n7 -->|Styles| n124
  n7 -->|Styles| n261
  n7 -->|Styles| n71
  n8 -->|Delivers| n15
  n8 -->|For| n13
  n8 -->|Written in| n93
  n8 -->|Styled by| n7
  n8 -->|Serves| n145
  n10 -->|Serves| n145
  n10 -->|Part of| n15
  n10 -->|Depends on| n16
  n10 -->|Depends on| n14
  n10 -->|Depends on| n4
  n10 -->|Depends on| n91
  n10 -->|Depends on| n126
  n10 -->|Depends on| n262
  n10 -->|Depends on| n259
  n10 -->|Depends on| n74
  n10 -->|Depends on| n73
  n15 -->|Deployed in| n13
  n20 -->|Refines| n145
  n20 -->|Depends on| n41
  n21 -->|Accepts| n20
  n22 -->|Refines| n145
  n22 -->|Depends on| n25
  n22 -->|Depends on| n42
  n22 -->|Depends on| n41
  n22 -->|Depends on| n62
  n22 -->|Depends on| n27
  n22 -->|Depends on| n56
  n22 -->|Depends on| n28
  n22 -->|Depends on| n43
  n22 -->|Depends on| n31
  n22 -->|Depends on| n64
  n23 -->|Accepts| n22
  n24 -->|Accepts| n22
  n27 -->|Serves| n145
  n27 -->|Depends on| n25
  n27 -->|Depends on| n42
  n27 -->|Depends on| n41
  n28 -->|Refines| n145
  n28 -->|Depends on| n42
  n28 -->|Depends on| n41
  n28 -->|Depends on| n26
  n29 -->|Accepts| n28
  n30 -->|Accepts| n28
  n31 -->|Refines| n145
  n31 -->|Depends on| n42
  n31 -->|Depends on| n41
  n32 -->|Accepts| n31
  n33 -->|Refines| n145
  n33 -->|Depends on| n62
  n33 -->|Depends on| n41
  n33 -->|Depends on| n50
  n34 -->|Accepts| n33
  n36 -->|Refines| n145
  n37 -->|Accepts| n36
  n39 -->|Refines| n145
  n39 -->|Refines| n138
  n39 -->|Depends on| n33
  n39 -->|Depends on| n22
  n40 -->|Accepts| n39
  n41 -->|Serves| n145
  n43 -->|Refines| n145
  n43 -->|Depends on| n25
  n43 -->|Depends on| n42
  n43 -->|Depends on| n41
  n43 -->|Depends on| n27
  n43 -->|Depends on| n64
  n43 -->|Depends on| n35
  n44 -->|Accepts| n43
  n45 -->|Accepts| n43
  n47 -->|Refines| n145
  n47 -->|Refines| n138
  n47 -->|Depends on| n33
  n47 -->|Depends on| n22
  n47 -->|Depends on| n59
  n47 -->|Depends on| n46
  n47 -->|Depends on| n50
  n47 -->|Depends on| n61
  n48 -->|Accepts| n47
  n49 -->|Accepts| n47
  n51 -->|Refines| n145
  n51 -->|Depends on| n50
  n52 -->|Accepts| n51
  n53 -->|Refines| n145
  n53 -->|Depends on| n41
  n53 -->|Depends on| n55
  n53 -->|Depends on| n50
  n54 -->|Accepts| n53
  n56 -->|Refines| n145
  n56 -->|Depends on| n25
  n56 -->|Depends on| n41
  n56 -->|Depends on| n64
  n57 -->|Accepts| n56
  n58 -->|Accepts| n56
  n59 -->|Refines| n145
  n59 -->|Depends on| n25
  n59 -->|Depends on| n41
  n59 -->|Depends on| n50
  n60 -->|Accepts| n59
  n62 -->|Refines| n145
  n62 -->|Depends on| n25
  n62 -->|Depends on| n41
  n63 -->|Accepts| n62
  n64 -->|Refines| n145
  n64 -->|Depends on| n41
  n64 -->|Depends on| n38
  n65 -->|Accepts| n64
  n66 -->|Accepts| n64
  n67 -->|Refines| n145
  n67 -->|Depends on| n33
  n67 -->|Depends on| n22
  n67 -->|Depends on| n41
  n68 -->|Accepts| n67
  n69 -->|Serves| n145
  n69 -->|Depends on| n67
  n69 -->|Depends on| n77
  n69 -->|Depends on| n36
  n69 -->|Depends on| n98
  n69 -->|Depends on| n97
  n71 -->|Serves| n145
  n71 -->|Depends on| n94
  n71 -->|Depends on| n91
  n71 -->|Depends on| n96
  n71 -->|Depends on| n89
  n71 -->|Depends on| n90
  n71 -->|Depends on| n80
  n71 -->|Depends on| n77
  n72 -->|Serves| n145
  n72 -->|Depends on| n79
  n72 -->|Depends on| n80
  n74 -->|Serves| n145
  n74 -->|Depends on| n16
  n74 -->|Depends on| n71
  n74 -->|Depends on| n72
  n74 -->|Depends on| n69
  n74 -->|Depends on| n73
  n74 -->|Depends on| n126
  n77 -->|Refines| n145
  n78 -->|Accepts| n77
  n80 -->|Refines| n145
  n80 -->|Depends on| n79
  n81 -->|Accepts| n80
  n82 -->|Languages offered| n76
  n82 -->|Serves| n145
  n83 -->|Languages offered| n76
  n83 -->|Serves| n145
  n85 -->|Refines| n145
  n85 -->|Depends on| n84
  n86 -->|Accepts| n85
  n89 -->|Serves| n145
  n89 -->|Depends on| n25
  n89 -->|Depends on| n87
  n89 -->|Depends on| n88
  n90 -->|Serves| n145
  n90 -->|Depends on| n33
  n90 -->|Depends on| n22
  n91 -->|Serves| n143
  n91 -->|Depends on| n76
  n91 -->|Depends on| n139
  n91 -->|Depends on| n95
  n94 -->|Serves| n143
  n94 -->|Depends on| n98
  n94 -->|Depends on| n97
  n94 -->|Depends on| n91
  n96 -->|Serves| n143
  n96 -->|Depends on| n94
  n96 -->|Depends on| n91
  n97 -->|Written in| n92
  n97 -->|Translates| n98
  n98 -->|Written in| n93
  n100 -->|Refines| n145
  n100 -->|Depends on| n41
  n100 -->|Depends on| n53
  n100 -->|Depends on| n20
  n100 -->|Depends on| n99
  n100 -->|Depends on| n55
  n101 -->|Accepts| n100
  n102 -->|Accepts| n100
  n103 -->|Serves| n145
  n103 -->|Depends on| n100
  n103 -->|Depends on| n94
  n103 -->|Depends on| n96
  n105 -->|Serves| n145
  n106 -->|Serves| n145
  n107 -->|Serves| n145
  n108 -->|Serves| n145
  n109 -->|Serves| n145
  n110 -->|Serves| n145
  n111 -->|Serves| n145
  n112 -->|Serves| n145
  n114 -->|Refines| n137
  n114 -->|Depends on| n85
  n115 -->|Accepts| n114
  n116 -->|Refines| n137
  n116 -->|Depends on| n113
  n117 -->|Accepts| n116
  n118 -->|Refines| n137
  n119 -->|Accepts| n118
  n120 -->|Refines| n137
  n121 -->|Accepts| n120
  n122 -->|Refines| n137
  n123 -->|Accepts| n122
  n124 -->|Serves| n145
  n124 -->|Serves| n137
  n124 -->|Depends on| n122
  n124 -->|Depends on| n116
  n124 -->|Depends on| n120
  n124 -->|Depends on| n22
  n124 -->|Depends on| n103
  n124 -->|Depends on| n51
  n124 -->|Depends on| n104
  n124 -->|Depends on| n94
  n124 -->|Depends on| n91
  n124 -->|Depends on| n96
  n124 -->|Depends on| n75
  n126 -->|Serves| n145
  n126 -->|Depends on| n16
  n126 -->|Depends on| n11
  n126 -->|Depends on| n264
  n126 -->|Depends on| n255
  n126 -->|Depends on| n127
  n126 -->|Depends on| n124
  n126 -->|Depends on| n94
  n126 -->|Depends on| n91
  n126 -->|Depends on| n96
  n126 -->|Depends on| n273
  n127 -->|Serves| n145
  n127 -->|Serves| n137
  n127 -->|Depends on| n135
  n127 -->|Depends on| n33
  n127 -->|Depends on| n118
  n127 -->|Depends on| n114
  n128 -->|Serves| n137
  n128 -->|Applied by| n135
  n128 -->|Applied by| n118
  n129 -->|Serves| n138
  n129 -->|Applied by| n82
  n129 -->|Applied by| n14
  n129 -->|Applied by| n3
  n130 -->|Serves| n137
  n130 -->|Applied by| n254
  n131 -->|Serves| n143
  n131 -->|Applied by| n76
  n131 -->|Applied by| n139
  n132 -->|Serves| n145
  n132 -->|Applied by| n15
  n132 -->|Applied by| n8
  n132 -->|Applied by| n206
  n132 -->|Applied by| n5
  n133 -->|Serves| n145
  n133 -->|Applied by| n157
  n134 -->|Serves| n145
  n134 -->|Applied by| n144
  n134 -->|Applied by| n126
  n135 -->|Refines| n137
  n135 -->|Depends on| n142
  n136 -->|Accepts| n135
  n139 -->|Refines| n143
  n140 -->|Accepts| n139
  n141 -->|Accepts| n139
  n146 -->|Verifies| n4
  n146 -->|Verifies| n96
  n146 -->|Verifies| n94
  n146 -->|Verifies| n71
  n146 -->|Verifies| n127
  n146 -->|Verifies| n124
  n146 -->|Verifies| n69
  n146 -->|Verifies| n264
  n146 -->|Verifies| n261
  n146 -->|Verifies| n41
  n146 -->|In| n18
  n146 -->|Depends on| n4
  n146 -->|Depends on| n96
  n146 -->|Depends on| n94
  n146 -->|Depends on| n41
  n146 -->|Depends on| n71
  n146 -->|Depends on| n127
  n146 -->|Depends on| n124
  n146 -->|Depends on| n69
  n146 -->|Depends on| n264
  n146 -->|Depends on| n261
  n146 -->|Depends on| n80
  n146 -->|Depends on| n82
  n146 -->|Depends on| n83
  n146 -->|Depends on| n73
  n146 -->|Depends on| n151
  n146 -->|Depends on| n75
  n146 -->|Depends on| n93
  n146 -->|Depends on| n97
  n146 -->|Depends on| n98
  n146 -->|Depends on| n152
  n147 -->|Verifies| n127
  n147 -->|Verifies| n124
  n147 -->|Verifies| n126
  n147 -->|Verifies| n22
  n147 -->|Verifies| n59
  n147 -->|Verifies| n56
  n147 -->|Verifies| n43
  n147 -->|Verifies| n31
  n147 -->|Verifies| n28
  n147 -->|Verifies| n41
  n147 -->|Verifies| n33
  n147 -->|Verifies| n62
  n147 -->|Verifies| n64
  n147 -->|Verifies| n27
  n147 -->|In| n18
  n147 -->|Depends on| n10
  n147 -->|Depends on| n19
  n147 -->|Depends on| n166
  n147 -->|Depends on| n59
  n147 -->|Depends on| n61
  n147 -->|Depends on| n42
  n147 -->|Depends on| n97
  n147 -->|Depends on| n164
  n148 -->|Verifies| n74
  n148 -->|Verifies| n10
  n148 -->|In| n18
  n148 -->|Depends on| n10
  n148 -->|Depends on| n19
  n148 -->|Depends on| n154
  n148 -->|Depends on| n152
  n149 -->|Written in| n92
  n150 -->|Verifies| n72
  n150 -->|Verifies| n69
  n150 -->|Verifies| n80
  n150 -->|Verifies| n77
  n150 -->|Verifies| n67
  n150 -->|Verifies| n127
  n150 -->|Verifies| n124
  n150 -->|In| n18
  n150 -->|Depends on| n72
  n150 -->|Depends on| n69
  n150 -->|Depends on| n127
  n150 -->|Depends on| n124
  n150 -->|Depends on| n82
  n150 -->|Depends on| n80
  n150 -->|Depends on| n59
  n150 -->|Depends on| n61
  n150 -->|Depends on| n42
  n150 -->|Depends on| n154
  n150 -->|Depends on| n164
  n152 -->|Written in| n92
  n153 -->|Depends on| n165
  n155 -->|Verifies| n74
  n155 -->|Verifies| n71
  n155 -->|Verifies| n72
  n155 -->|Verifies| n69
  n155 -->|Verifies| n126
  n155 -->|Verifies| n127
  n155 -->|Verifies| n124
  n155 -->|Verifies| n118
  n155 -->|Verifies| n114
  n155 -->|Verifies| n264
  n155 -->|Verifies| n162
  n155 -->|In| n18
  n155 -->|Depends on| n10
  n155 -->|Depends on| n19
  n155 -->|Depends on| n12
  n155 -->|Depends on| n73
  n155 -->|Depends on| n154
  n155 -->|Depends on| n42
  n155 -->|Depends on| n97
  n155 -->|Depends on| n164
  n156 -->|Verifies| n10
  n156 -->|Verifies| n4
  n156 -->|Verifies| n91
  n156 -->|Verifies| n94
  n156 -->|Verifies| n89
  n156 -->|Verifies| n90
  n156 -->|Verifies| n1
  n156 -->|Verifies| n153
  n156 -->|Verifies| n163
  n156 -->|In| n18
  n156 -->|Depends on| n10
  n156 -->|Depends on| n19
  n156 -->|Depends on| n95
  n156 -->|Depends on| n92
  n156 -->|Depends on| n93
  n156 -->|Depends on| n97
  n156 -->|Depends on| n98
  n156 -->|Depends on| n164
  n156 -->|Depends on| n82
  n156 -->|Depends on| n83
  n157 -->|Chooses| n163
  n157 -->|Chooses| n162
  n157 -->|Chooses| n153
  n157 -->|In| n18
  n158 -->|Verifies| n124
  n158 -->|Verifies| n126
  n158 -->|In| n18
  n158 -->|Decides for itself| n104
  n158 -->|Depends on| n10
  n158 -->|Depends on| n19
  n158 -->|Depends on| n154
  n158 -->|Depends on| n97
  n158 -->|Depends on| n149
  n159 -->|Verifies| n10
  n159 -->|Verifies| n126
  n159 -->|Verifies| n127
  n159 -->|Verifies| n124
  n159 -->|Verifies| n103
  n159 -->|Verifies| n100
  n159 -->|Verifies| n255
  n159 -->|In| n18
  n159 -->|Depends on| n10
  n159 -->|Depends on| n19
  n159 -->|Depends on| n73
  n159 -->|Depends on| n154
  n159 -->|Depends on| n97
  n159 -->|Depends on| n164
  n159 -->|Depends on| n82
  n159 -->|Depends on| n95
  n160 -->|Verifies| n262
  n160 -->|Verifies| n261
  n160 -->|Verifies| n259
  n160 -->|Verifies| n264
  n160 -->|Verifies| n256
  n160 -->|Verifies| n248
  n160 -->|Verifies| n10
  n160 -->|In| n18
  n160 -->|Depends on| n10
  n160 -->|Depends on| n19
  n160 -->|Depends on| n259
  n160 -->|Depends on| n167
  n160 -->|Depends on| n97
  n160 -->|Depends on| n164
  n161 -->|Verifies| n126
  n161 -->|Verifies| n127
  n161 -->|Verifies| n124
  n161 -->|Verifies| n10
  n161 -->|In| n18
  n161 -->|Depends on| n10
  n161 -->|Depends on| n19
  n161 -->|Depends on| n166
  n161 -->|Depends on| n97
  n161 -->|Depends on| n92
  n161 -->|Depends on| n164
  n162 -->|Implements| n11
  n162 -->|Implements| n12
  n163 -->|Implements| n16
  n163 -->|Implements| n19
  n164 -->|Written in| n92
  n169 -->|Serves| n145
  n170 -->|Serves| n145
  n171 -->|Serves| n145
  n172 -->|Checks| n204
  n172 -->|Signed by| n226
  n173 -->|Chooses| n199
  n173 -->|In| n188
  n175 -->|Serves| n145
  n176 -->|Serves| n145
  n177 -->|Reviews| n82
  n177 -->|Reviews| n83
  n177 -->|By the role| n245
  n178 -->|Serves| n138
  n179 -->|Serves| n145
  n180 -->|Written in| n92
  n181 -->|Serves| n145
  n181 -->|Depends on| n221
  n181 -->|Depends on| n226
  n182 -->|Written in| n92
  n184 -->|Requires| n222
  n184 -->|Deployed by| n241
  n184 -->|Programs assembled for| n188
  n184 -->|Follows the policy| n242
  n185 -->|Written in| n92
  n186 -->|Ships| n246
  n186 -->|Follows the policy| n192
  n187 -->|Serves| n145
  n189 -->|Verifies| n201
  n190 -->|Serves| n145
  n190 -->|Applied by| n247
  n190 -->|Applied by| n189
  n191 -->|Serves| n145
  n191 -->|Applied by| n202
  n192 -->|Its obligations| n225
  n193 -->|Removes| n227
  n194 -->|Checks| n204
  n194 -->|Signed by| n208
  n194 -->|Verifies| n267
  n195 -->|In| n188
  n196 -->|Ships| n204
  n196 -->|Programs assembled for| n188
  n196 -->|Follows the policy| n244
  n197 -->|Verifies| n198
  n197 -->|Verifies| n207
  n197 -->|In| n18
  n197 -->|Depends on| n198
  n197 -->|Depends on| n204
  n197 -->|Depends on| n207
  n197 -->|Depends on| n239
  n197 -->|Depends on| n76
  n197 -->|Depends on| n238
  n197 -->|Depends on| n234
  n197 -->|Depends on| n235
  n198 -->|Serves| n145
  n198 -->|Part of| n212
  n198 -->|Depends on| n204
  n198 -->|Depends on| n76
  n198 -->|Depends on| n207
  n198 -->|Depends on| n205
  n198 -->|Depends on| n239
  n199 -->|Serves| n145
  n199 -->|Depends on| n211
  n201 -->|Depends on| n200
  n202 -->|In| n188
  n203 -->|Serves| n145
  n204 -->|Produced by| n8
  n206 -->|Checks| n204
  n206 -->|Run by| n198
  n206 -->|Verifies| n0
  n206 -->|Verifies| n269
  n207 -->|Serves| n145
  n207 -->|Depends on| n9
  n207 -->|Depends on| n70
  n207 -->|Depends on| n125
  n209 -->|Serves| n145
  n209 -->|Part of| n212
  n209 -->|Depends on| n204
  n209 -->|Depends on| n240
  n209 -->|Depends on| n239
  n210 -->|Verifies| n209
  n210 -->|In| n18
  n210 -->|Depends on| n209
  n210 -->|Depends on| n204
  n210 -->|Depends on| n240
  n210 -->|Depends on| n238
  n210 -->|Depends on| n234
  n212 -->|Deployed in| n188
  n213 -->|Ships| n204
  n213 -->|Requires| n189
  n213 -->|Deployed by| n209
  n213 -->|Programs assembled for| n188
  n213 -->|Follows the policy| n214
  n214 -->|Its obligations| n176
  n214 -->|Its obligations| n220
  n214 -->|Its obligations| n231
  n214 -->|Its obligations| n203
  n214 -->|Its obligations| n187
  n216 -->|Amends| n215
  n217 -->|Runs elsewhere| n213
  n218 -->|Runs elsewhere| n213
  n218 -->|Then runs, each once the one before shipped| n224
  n218 -->|Its writer's settings| n215
  n218 -->|Makes available, once shipped| n204
  n219 -->|Serves| n145
  n220 -->|Serves| n145
  n222 -->|Run by| n230
  n223 -->|Its obligations| n169
  n223 -->|Its obligations| n175
  n223 -->|Its obligations| n219
  n223 -->|Its obligations| n179
  n223 -->|Its obligations| n178
  n223 -->|Its obligations| n171
  n223 -->|Its obligations| n231
  n223 -->|Its obligations| n203
  n223 -->|Its obligations| n187
  n224 -->|Ships| n204
  n224 -->|Requires| n189
  n224 -->|Deployed by| n209
  n224 -->|Programs assembled for| n188
  n224 -->|Follows the policy| n223
  n225 -->|Serves| n145
  n228 -->|Amends| n227
  n229 -->|Runs elsewhere| n186
  n229 -->|Its writer's settings| n227
  n230 -->|Serves| n145
  n230 -->|Part of| n212
  n230 -->|Depends on| n211
  n230 -->|Depends on| n181
  n230 -->|Depends on| n185
  n231 -->|Serves| n145
  n232 -->|Ships| n218
  n232 -->|Ships| n217
  n232 -->|Ships| n229
  n233 -->|Serves| n145
  n233 -->|Applied by| n199
  n233 -->|Applied by| n173
  n234 -->|Written in| n92
  n235 -->|Written in| n92
  n236 -->|In| n18
  n237 -->|Serves| n138
  n237 -->|Serves| n145
  n237 -->|Applied by| n213
  n237 -->|Applied by| n224
  n237 -->|Applied by| n206
  n237 -->|Applied by| n194
  n237 -->|Applied by| n177
  n237 -->|Applied by| n198
  n237 -->|Applied by| n209
  n237 -->|Applied by| n174
  n237 -->|Applied by| n168
  n237 -->|Applied by| n218
  n237 -->|Applied by| n217
  n237 -->|Applied by| n232
  n237 -->|Applied by| n195
  n237 -->|Applied by| n236
  n239 -->|Written in| n92
  n241 -->|Serves| n145
  n241 -->|Part of| n212
  n241 -->|Depends on| n211
  n241 -->|Depends on| n181
  n241 -->|Depends on| n185
  n242 -->|Its obligations| n220
  n243 -->|Verifies| n230
  n243 -->|Verifies| n241
  n243 -->|Verifies| n181
  n243 -->|In| n18
  n243 -->|Depends on| n230
  n243 -->|Depends on| n241
  n243 -->|Depends on| n181
  n243 -->|Depends on| n221
  n243 -->|Depends on| n185
  n243 -->|Depends on| n180
  n243 -->|Depends on| n235
  n243 -->|Depends on| n211
  n243 -->|Depends on| n183
  n243 -->|Depends on| n182
  n244 -->|Its obligations| n170
  n247 -->|Chooses| n201
  n247 -->|In| n188
  n248 -->|Refines| n137
  n248 -->|Depends on| n251
  n249 -->|Accepts| n248
  n250 -->|Serves| n137
  n252 -->|Refines| n137
  n252 -->|Depends on| n251
  n253 -->|Accepts| n252
  n254 -->|In| n13
  n254 -->|In| n18
  n255 -->|Serves| n145
  n255 -->|Depends on| n95
  n256 -->|Refines| n137
  n256 -->|Depends on| n251
  n256 -->|Depends on| n263
  n257 -->|Accepts| n256
  n258 -->|Accepts| n256
  n259 -->|Serves| n137
  n259 -->|Depends on| n250
  n259 -->|Depends on| n252
  n261 -->|Serves| n137
  n261 -->|Serves| n145
  n261 -->|Depends on| n94
  n261 -->|Depends on| n91
  n262 -->|Serves| n137
  n262 -->|Serves| n145
  n262 -->|Depends on| n16
  n262 -->|Depends on| n259
  n262 -->|Depends on| n264
  n262 -->|Depends on| n261
  n262 -->|Depends on| n248
  n262 -->|Depends on| n256
  n262 -->|Depends on| n142
  n264 -->|Serves| n145
  n264 -->|Depends on| n265
  n267 -->|Implements| n11
  n267 -->|Depends on| n266
  n269 -->|Implements| n17
  n269 -->|Uses| n274
  n269 -->|Uses| n275
  n269 -->|Depends on| n270
  n269 -->|Depends on| n272
  n269 -->|Depends on| n273
  n269 -->|Depends on| n271
  n276 -->|Serves| n145
  n277 -->|In| n188
  n278 -->|Serves| n145
  n279 -->|In| n13
  n280 -->|Serves| n145
  n280 -->|Applied by| n277
  n280 -->|Applied by| n279
  n23 -.->|Depends on| n33
  n24 -.->|Depends on| n25
  n24 -.->|Depends on| n33
  n24 -.->|Depends on| n42
  n32 -.->|Depends on| n42
  n45 -.->|Depends on| n25
  n54 -.->|Depends on| n33
  n54 -.->|Depends on| n22
  n60 -.->|Depends on| n33
  n60 -.->|Depends on| n22
  n63 -.->|Depends on| n25
  n81 -.->|Depends on| n79
  n81 -.->|Depends on| n36
  n81 -.->|Depends on| n33
  n81 -.->|Depends on| n77
  n81 -.->|Depends on| n42
  n81 -.->|Depends on| n59
  n81 -.->|Depends on| n22
  n81 -.->|Depends on| n61
  n82 -.->|Depends on| n47
  n82 -.->|Depends on| n39
  n82 -.->|Depends on| n85
  n82 -.->|Depends on| n142
  n83 -.->|Depends on| n75
  n83 -.->|Depends on| n135
  n83 -.->|Depends on| n85
  n83 -.->|Depends on| n36
  n83 -.->|Depends on| n80
  n101 -.->|Depends on| n33
  n101 -.->|Depends on| n22
  n101 -.->|Depends on| n20
  n102 -.->|Depends on| n33
  n102 -.->|Depends on| n22
  n169 -.->|Depends on| n213
  n170 -.->|Depends on| n224
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n193,n216,n228,n268 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
