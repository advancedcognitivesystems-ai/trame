# Overlaps

*The values claimed by several nodes on 19 December 2026, and how each overlap was settled.*

## How the repository merges into main · value.checks

```mermaid
flowchart TB
  n0["How the repository merges into main<br/><small>Decision</small>"]:::neutral
  n1["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
  n2["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
  n3["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
  n4["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
  n1 -->|Claims| n0
  n2 -->|Claims| n0
  n3 -->|Claims| n0
  n4 ==>|Claims| n0
  n1 -.-|Overlaps| n2
  n1 -.-|Overlaps| n3
  n1 -.-|Overlaps| n4
  n2 -.-|Overlaps| n3
  n2 -.-|Overlaps| n4
  n3 -.-|Overlaps| n4
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1,n2,n3,n4 stroke-dasharray:4 3
```

> Overlap on `value.checks` of [How the repository merges into main](sdlc.md#MainBranch), between [C7: libs/access is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment2), [C4: libs/signatures is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment3), [Poselia's check no longer required](sdlc.md#MainBranchAmendment4) and [libs/npm's check required](sdlc.md#MainBranchAmendment5): [libs/npm's check required](sdlc.md#MainBranchAmendment5) prevails ("C4: libs/signatures is a project of the repository; its check is required on each pull request" replaces "C7: libs/access is a project of the repository; its check is required on each pull request"; "Poselia's check no longer required" replaces "C4: libs/signatures is a project of the repository; its check is required on each pull request"; "libs/npm's check required" replaces "Poselia's check no longer required").

## The repository's projects · value

```mermaid
flowchart TB
  n0["The repository's projects<br/><small>Decision</small>"]:::neutral
  n1["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
  n2["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
  n3["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
  n4["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
  n5["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
  n1 -->|Claims| n0
  n2 -->|Claims| n0
  n3 -->|Claims| n0
  n4 -->|Claims| n0
  n5 ==>|Claims| n0
  n1 -.-|Overlaps| n2
  n1 -.-|Overlaps| n3
  n1 -.-|Overlaps| n4
  n1 -.-|Overlaps| n5
  n2 -.-|Overlaps| n3
  n2 -.-|Overlaps| n4
  n2 -.-|Overlaps| n5
  n3 -.-|Overlaps| n4
  n3 -.-|Overlaps| n5
  n4 -.-|Overlaps| n5
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1,n2,n3,n4,n5 stroke-dasharray:4 3
```

> Overlap on `value` of [The repository's projects](sdlc.md#RepositoryProjects), between [C7: libs/access is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment), [C4: libs/signatures is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment2), [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3), [Trame reads Poselia: its scenarios compile it](sdlc.md#RepositoryProjectsAmendment4) and [Trame reads the application of its scenarios, its own](sdlc.md#RepositoryProjectsAmendment5): [Trame reads the application of its scenarios, its own](sdlc.md#RepositoryProjectsAmendment5) prevails ("C4: libs/signatures is a project of the repository, carried after the libraries it imports" replaces "C7: libs/access is a project of the repository, carried after the libraries it imports"; "Trame in public: libs/npm is a project of the repository, carried after the libraries it imports" replaces "C4: libs/signatures is a project of the repository, carried after the libraries it imports"; "Trame reads Poselia: its scenarios compile it" replaces "Trame in public: libs/npm is a project of the repository, carried after the libraries it imports"; "Trame reads the application of its scenarios, its own" replaces "Trame reads Poselia: its scenarios compile it").

## When the site is made on GitHub · value.alsoInstalls

```mermaid
flowchart TB
  n0["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
  n1["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
  n2["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
  n3["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
  n1 -->|Claims| n0
  n2 -->|Claims| n0
  n3 ==>|Claims| n0
  n1 -.-|Overlaps| n2
  n1 -.-|Overlaps| n3
  n2 -.-|Overlaps| n3
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1,n2,n3 stroke-dasharray:4 3
```

> Overlap on `value.alsoInstalls` of [When the site is made on GitHub](sdlc.md#SiteOnGitHub), between [C7: libs/access is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment), [C4: libs/signatures is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment2) and [The site's workflow installs nothing of Poselia's](sdlc.md#SiteOnGitHubAmendment3): [The site's workflow installs nothing of Poselia's](sdlc.md#SiteOnGitHubAmendment3) prevails ("C4: libs/signatures is a project of the repository, whose graph the site exports" replaces "C7: libs/access is a project of the repository, whose graph the site exports"; "The site's workflow installs nothing of Poselia's" replaces "C4: libs/signatures is a project of the repository, whose graph the site exports").
