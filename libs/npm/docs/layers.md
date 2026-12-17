# Layers

*The graph in force on 17 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph packages["npm · Packages"]
    n0["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n1["The judgment<br/><small>Package</small>"]:::neutral
    n2["Trame<br/><small>Package</small>"]:::neutral
    n3["The people of the repository<br/><small>Package</small>"]:::neutral
    n4["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["npm · Product"]
    n5["Reached from npm<br/><small>Goal</small>"]:::neutral
  end
  subgraph publication["npm · Publication"]
    n6["The versions a project froze<br/><small>Port</small>"]:::neutral
    n7["The library's commands<br/><small>Component</small>"]:::neutral
    n8["The line of the library's commands<br/><small>Standard</small>"]:::neutral
    n9["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n10["Every project of the repository, published on npm<br/><small>Entry point</small>"]:::held
    n11["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n12["Taken whole, under Trame's names<br/><small>Repeal</small>"]:::neutral
    n13["Published from a machine, taken whole, under Trame's names<br/><small>Architecture decision</small>"]:::neutral
    n14["Published on npm<br/><small>Entry point</small>"]:::held
    n15["A library's releases<br/><small>Function</small>"]:::unknown
  end
  subgraph registry["npm · The registry"]
    n16["In the project's modules<br/><small>Architecture decision</small>"]:::neutral
    n17["Trame's names<br/><small>Function</small>"]:::unknown
    n18["Trame under the scope acsai<br/><small>Amendment</small>"]:::neutral
    n19["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n20["npm's command line<br/><small>Port</small>"]:::neutral
    n21["The names on npm<br/><small>Port</small>"]:::neutral
    n22["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n23["npm's dev dependencies and Node's package fields<br/><small>Standard</small>"]:::neutral
    n24["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n25["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n26["Packages from npm<br/><small>Implementation</small>"]:::held
    n27["npm's publishers of trust<br/><small>Standard</small>"]:::neutral
    n28["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n29["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n30["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n31["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n32["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n34["A project published by hand<br/><small>Scenario</small>"]:::held
    n35["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n36["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n37["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n38["The newest version, published once<br/><small>Scenario</small>"]:::held
    n39["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n40["npm in memory<br/><small>Function</small>"]:::unknown
    n41["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n42["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n43["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n44["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n45["The small project<br/><small>Decision</small>"]:::neutral
    n46["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n47["The scenarios' repository<br/><small>Function</small>"]:::held
    n48["The repository, published<br/><small>Scenario</small>"]:::held
    n49["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n50["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n51["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n52["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n53["Test<br/><small>Environment</small>"]:::neutral
    n54["The small project, chosen<br/><small>Function</small>"]:::unknown
    n55["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n56["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n57["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n58["The next version<br/><small>Shipment</small>"]:::unknown
    n59["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n60["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n61["On npm<br/><small>Shipment</small>"]:::unknown
    n62["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n63["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n64["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n65["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n66["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n67["What it states, published<br/><small>Obligation</small>"]:::neutral
    n68["The library of npm<br/><small>Artefact</small>"]:::unknown
    n69["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n70["Browser<br/><small>Environment</small>"]:::neutral
    n71["commands<br/><small>Package</small>"]:::neutral
    n72["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n73["documents<br/><small>Package</small>"]:::neutral
    n74["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n75["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n76["Local<br/><small>Environment</small>"]:::neutral
    n77["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n78["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n79["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n80["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Serves| n5
  n9 -->|Written in| n80
  n10 -->|Serves| n5
  n10 -->|Part of| n7
  n10 -->|Depends on| n21
  n10 -->|Depends on| n8
  n10 -->|Depends on| n9
  n11 -->|Chooses| n14
  n11 -->|Chooses| n26
  n11 -->|Chooses| n22
  n11 -->|Chooses| n17
  n11 -->|Chooses| n15
  n11 -->|Serves| n5
  n13 -->|Serves| n5
  n13 -->|Applied by| n11
  n14 -->|Serves| n5
  n14 -->|Part of| n7
  n14 -->|Depends on| n21
  n14 -->|Depends on| n6
  n14 -->|Depends on| n20
  n14 -->|Depends on| n9
  n15 -->|Serves| n5
  n15 -->|Implements| n6
  n15 -->|Depends on| n24
  n16 -->|Serves| n5
  n16 -->|Applied by| n24
  n16 -->|Applied by| n22
  n16 -->|Applied by| n25
  n17 -->|Serves| n5
  n17 -->|Implements| n21
  n17 -->|Depends on| n29
  n18 -->|Amends| n29
  n19 -->|Serves| n5
  n19 -->|Applied by| n26
  n19 -->|Applied by| n20
  n19 -->|Applied by| n21
  n22 -->|Implements| n20
  n22 -->|Depends on| n28
  n22 -->|Depends on| n23
  n22 -->|Depends on| n27
  n22 -->|Depends on| n24
  n23 -->|Serves| n5
  n26 -->|Depends on| n20
  n26 -->|Depends on| n21
  n26 -->|Depends on| n28
  n26 -->|Depends on| n23
  n27 -->|Serves| n5
  n28 -->|Serves| n5
  n30 -->|Serves| n5
  n31 -->|Serves| n5
  n32 -->|Serves| n5
  n33 -->|Serves| n5
  n34 -->|Verifies| n14
  n34 -->|In| n53
  n34 -->|Decides for itself| n45
  n34 -->|Depends on| n14
  n34 -->|Depends on| n41
  n34 -->|Depends on| n51
  n34 -->|Depends on| n28
  n34 -->|Depends on| n39
  n35 -->|In| n53
  n35 -->|Serves| n5
  n36 -->|Serves| n5
  n36 -->|Applied by| n42
  n36 -->|Applied by| n43
  n36 -->|Applied by| n35
  n36 -->|Applied by| n44
  n37 -->|Serves| n5
  n37 -->|Implements| n21
  n37 -->|Depends on| n50
  n38 -->|Verifies| n14
  n38 -->|In| n53
  n38 -->|Depends on| n14
  n38 -->|Depends on| n41
  n38 -->|Depends on| n50
  n38 -->|Depends on| n51
  n38 -->|Depends on| n28
  n38 -->|Depends on| n39
  n39 -->|Written in| n80
  n40 -->|Serves| n5
  n40 -->|Implements| n20
  n40 -->|Implements| n41
  n40 -->|Depends on| n28
  n42 -->|Chooses| n40
  n42 -->|Chooses| n37
  n42 -->|Chooses| n15
  n42 -->|In| n53
  n42 -->|Serves| n5
  n43 -->|Chooses| n26
  n43 -->|In| n53
  n43 -->|Serves| n5
  n44 -->|Chooses| n54
  n44 -->|In| n53
  n44 -->|Serves| n5
  n46 -->|Chooses| n47
  n46 -->|In| n53
  n46 -->|Serves| n5
  n47 -->|Serves| n5
  n47 -->|Depends on| n51
  n48 -->|Verifies| n10
  n48 -->|Verifies| n47
  n48 -->|In| n53
  n48 -->|Depends on| n10
  n48 -->|Depends on| n50
  n48 -->|Depends on| n51
  n48 -->|Depends on| n8
  n48 -->|Depends on| n9
  n48 -->|Depends on| n39
  n49 -->|Serves| n5
  n49 -->|Applied by| n46
  n52 -->|Verifies| n26
  n52 -->|In| n53
  n52 -->|Depends on| n41
  n52 -->|Depends on| n50
  n52 -->|Depends on| n51
  n52 -->|Depends on| n28
  n52 -->|Depends on| n23
  n52 -->|Depends on| n39
  n54 -->|Serves| n5
  n54 -->|Depends on| n45
  n55 -->|Verifies| n14
  n55 -->|In| n53
  n55 -->|Depends on| n14
  n55 -->|Depends on| n41
  n55 -->|Depends on| n39
  n56 -->|Verifies| n14
  n56 -->|In| n53
  n56 -->|Decides for itself| n50
  n56 -->|Depends on| n14
  n56 -->|Depends on| n41
  n56 -->|Depends on| n39
  n57 -->|Serves| n5
  n57 -->|Applied by| n62
  n58 -->|Ships| n68
  n58 -->|Follows the policy| n69
  n60 -->|Runs elsewhere| n61
  n60 -->|Its writer's settings| n59
  n61 -->|Ships| n68
  n61 -->|Deployed by| n14
  n61 -->|Programs assembled for| n76
  n62 -->|In| n76
  n63 -->|Serves| n5
  n65 -->|Runs elsewhere| n58
  n65 -->|Its writer's settings| n64
  n66 -->|Ships| n65
  n66 -->|Ships| n60
  n67 -->|Serves| n5
  n69 -->|Its obligations| n63
  n69 -->|Its obligations| n67
  n71 -->|Serves| n5
  n72 -->|In| n76
  n73 -->|Serves| n5
  n74 -->|Serves| n5
  n74 -->|Applied by| n75
  n75 -->|In| n53
  n75 -->|Serves| n5
  n77 -->|In| n70
  n78 -->|Chooses| n14
  n78 -->|Chooses| n26
  n78 -->|Chooses| n22
  n78 -->|Chooses| n17
  n78 -->|Chooses| n15
  n78 -->|Takes| n11
  n78 -->|In| n76
  n79 -->|Serves| n5
  n79 -->|Applied by| n72
  n79 -->|Applied by| n77
  n79 -->|Applied by| n78
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n12,n18,n25 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
