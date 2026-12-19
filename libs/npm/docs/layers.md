# Layers

*The graph in force on 19 December 2026, ordered by distance to the goals.*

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
    n34["Version 0.4.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n35["A project published by hand<br/><small>Scenario</small>"]:::held
    n36["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n37["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n38["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n39["The newest version, published once<br/><small>Scenario</small>"]:::held
    n40["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n41["npm in memory<br/><small>Function</small>"]:::unknown
    n42["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n43["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n44["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n45["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n46["The small project<br/><small>Decision</small>"]:::neutral
    n47["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n48["The scenarios' repository<br/><small>Function</small>"]:::held
    n49["The repository, published<br/><small>Scenario</small>"]:::held
    n50["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n51["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n52["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n53["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n54["Test<br/><small>Environment</small>"]:::neutral
    n55["The small project, chosen<br/><small>Function</small>"]:::unknown
    n56["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n57["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n58["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n59["The next version<br/><small>Shipment</small>"]:::unknown
    n60["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n61["The npm workflow<br/><small>Artefact</small>"]:::held
    n62["On npm<br/><small>Shipment</small>"]:::unknown
    n63["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n64["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n65["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n66["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n67["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n68["What it states, published<br/><small>Obligation</small>"]:::neutral
    n69["The library of npm<br/><small>Artefact</small>"]:::unknown
    n70["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n71["Browser<br/><small>Environment</small>"]:::neutral
    n72["commands<br/><small>Package</small>"]:::neutral
    n73["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n74["documents<br/><small>Package</small>"]:::neutral
    n75["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n76["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n77["Local<br/><small>Environment</small>"]:::neutral
    n78["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n79["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n80["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n81["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Serves| n5
  n9 -->|Written in| n81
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
  n34 -->|Serves| n5
  n35 -->|Verifies| n14
  n35 -->|In| n54
  n35 -->|Decides for itself| n46
  n35 -->|Depends on| n14
  n35 -->|Depends on| n42
  n35 -->|Depends on| n52
  n35 -->|Depends on| n28
  n35 -->|Depends on| n40
  n36 -->|In| n54
  n36 -->|Serves| n5
  n37 -->|Serves| n5
  n37 -->|Applied by| n43
  n37 -->|Applied by| n44
  n37 -->|Applied by| n36
  n37 -->|Applied by| n45
  n38 -->|Serves| n5
  n38 -->|Implements| n21
  n38 -->|Depends on| n51
  n39 -->|Verifies| n14
  n39 -->|In| n54
  n39 -->|Depends on| n14
  n39 -->|Depends on| n42
  n39 -->|Depends on| n51
  n39 -->|Depends on| n52
  n39 -->|Depends on| n28
  n39 -->|Depends on| n40
  n40 -->|Written in| n81
  n41 -->|Serves| n5
  n41 -->|Implements| n20
  n41 -->|Implements| n42
  n41 -->|Depends on| n28
  n43 -->|Chooses| n41
  n43 -->|Chooses| n38
  n43 -->|Chooses| n15
  n43 -->|In| n54
  n43 -->|Serves| n5
  n44 -->|Chooses| n26
  n44 -->|In| n54
  n44 -->|Serves| n5
  n45 -->|Chooses| n55
  n45 -->|In| n54
  n45 -->|Serves| n5
  n47 -->|Chooses| n48
  n47 -->|In| n54
  n47 -->|Serves| n5
  n48 -->|Serves| n5
  n48 -->|Depends on| n52
  n49 -->|Verifies| n10
  n49 -->|Verifies| n48
  n49 -->|In| n54
  n49 -->|Depends on| n10
  n49 -->|Depends on| n51
  n49 -->|Depends on| n52
  n49 -->|Depends on| n8
  n49 -->|Depends on| n9
  n49 -->|Depends on| n40
  n50 -->|Serves| n5
  n50 -->|Applied by| n47
  n53 -->|Verifies| n26
  n53 -->|In| n54
  n53 -->|Depends on| n42
  n53 -->|Depends on| n51
  n53 -->|Depends on| n52
  n53 -->|Depends on| n28
  n53 -->|Depends on| n23
  n53 -->|Depends on| n40
  n55 -->|Serves| n5
  n55 -->|Depends on| n46
  n56 -->|Verifies| n14
  n56 -->|In| n54
  n56 -->|Depends on| n14
  n56 -->|Depends on| n42
  n56 -->|Depends on| n40
  n57 -->|Verifies| n14
  n57 -->|In| n54
  n57 -->|Decides for itself| n51
  n57 -->|Depends on| n14
  n57 -->|Depends on| n42
  n57 -->|Depends on| n40
  n58 -->|Serves| n5
  n58 -->|Applied by| n63
  n59 -->|Ships| n69
  n59 -->|Follows the policy| n70
  n61 -->|Runs elsewhere| n62
  n61 -->|Its writer's settings| n60
  n62 -->|Ships| n69
  n62 -->|Deployed by| n14
  n62 -->|Programs assembled for| n77
  n63 -->|In| n77
  n64 -->|Serves| n5
  n66 -->|Runs elsewhere| n59
  n66 -->|Its writer's settings| n65
  n67 -->|Ships| n66
  n67 -->|Ships| n61
  n68 -->|Serves| n5
  n70 -->|Its obligations| n64
  n70 -->|Its obligations| n68
  n72 -->|Serves| n5
  n73 -->|In| n77
  n74 -->|Serves| n5
  n75 -->|Serves| n5
  n75 -->|Applied by| n76
  n76 -->|In| n54
  n76 -->|Serves| n5
  n78 -->|In| n71
  n79 -->|Chooses| n14
  n79 -->|Chooses| n26
  n79 -->|Chooses| n22
  n79 -->|Chooses| n17
  n79 -->|Chooses| n15
  n79 -->|Takes| n11
  n79 -->|In| n77
  n80 -->|Serves| n5
  n80 -->|Applied by| n73
  n80 -->|Applied by| n78
  n80 -->|Applied by| n79
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n12,n18,n25 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
