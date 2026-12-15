---
schema_version: "2.0.0"
id: "resource:system-design-primer"
record_revision: 2
kind: "engineering_resource"
name: "System Design Primer"
aliases: ["system design primer github"]
summary: "Open-source study guide covering scalable system design topics (load balancing, caching, databases, queuing) with diagrams and interview exercises."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "documentation", "distributed-systems"]
maintainer:
  name: "Donne Martin"
  type: "individual"
  url: "https://github.com/donnemartin"
external_ids:
  github_repo: "donnemartin/system-design-primer"
links:
  official_site: null
  documentation: "https://github.com/donnemartin/system-design-primer/blob/master/README.md"
  repository: "https://github.com/donnemartin/system-design-primer"
license:
  spdx: CC-BY-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public study-guide repository; a single licence expression was not verified for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Markdown", "Python"]
software_status:
  state: "active"
  note: "Community study guide (not a vendor standard) widely used for system-design interview preparation and team learning."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You prepare for system-design interviews or teach scalable-system vocabulary with diagrams and exercises.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants a shared reading list on caching, load balancing, databases, and messaging patterns.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need vendor-neutral procurement or production architecture decisions; validate designs against real workloads.", evidence_ids: ["ev-002"]}
    - {statement: "You treat interview patterns as production defaults without adapting to your constraints.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broad, diagram-rich coverage of classic scalability patterns, traded against interview framing that needs production adaptation.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docker", relation: "works_with", conditions: "Primer exercises use containers and services to illustrate deployment patterns behind scalable architectures.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kubernetes", relation: "works_with", conditions: "Primer scaling and orchestration topics map onto Kubernetes deployments in production learning paths.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Primer database and indexing topics map onto PostgreSQL deployments in production learning paths.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Study material contains example code and exercises; review snippets before running them and keep secrets out of exercise repos."
evidence:
  - {id: "ev-001", claim: "The official donnemartin/system-design-primer repository contains the System Design Primer study guide and exercises.", source_url: "https://github.com/donnemartin/system-design-primer", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The primer README covers scalability topics including load balancing, DNS, caching, databases, indexing, and queues with diagrams.", source_url: "https://github.com/donnemartin/system-design-primer/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Repo License section provides code/resources under Creative Commons Attribution 4.0 International (CC BY 4.0), per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/donnemartin/system-design-primer", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official system-design-primer LICENSE.txt states code and resources are provided under Creative Commons Attribution 4.0 International."
    source_url: "https://raw.githubusercontent.com/donnemartin/system-design-primer/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "A single licence expression for the guide text and code was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing material."
  - "The guide reflects classic interview-oriented patterns; newer managed and serverless building blocks need supplementary reading."
spec:
  resource_subtype: "learning_reference"
  format: "Markdown study guide with diagrams and exercises in a Git repository"
  intended_audience: "Engineers preparing for system-design interviews, engineering managers running study groups"
  standard_body: "Donne Martin and contributors"
  spec_version: null
  last_major_update: null
---

# System Design Primer

## Overview
The System Design Primer is a community-maintained study guide to designing scalable systems: horizontal scaling, load balancers, DNS, caching, CDNs, databases and indexes, queues, messaging, and rate limiting. Each topic pairs explanation and diagrams with interview-style exercises, and the whole guide lives as Markdown in GitHub.

## When to use
- You prepare for system-design interviews or teach scalable-system vocabulary with diagrams and exercises.
- Your team wants a shared reading list on caching, load balancing, databases, and messaging patterns.

## When to avoid
- You need vendor-neutral procurement or production architecture decisions; validate designs against real workloads.
- You treat interview patterns as production defaults without adapting to your constraints.

## Installation and setup
Clone the guide to read it offline:
```bash
git clone https://github.com/donnemartin/system-design-primer.git
cd system-design-primer
```

## Configuration and usage
Work through it linearly or jump by topic; the README is the table of contents:
```bash
grep -n "^## " README.md | head -n 40
# then open the sections for caching, databases, and queues
```

## Limitations and trade-offs
- Interview framing optimises for discussion, not for measured production trade-offs.
- Examples predate some current managed services; pair with vendor docs for managed offerings.
- Breadth is high and depth per topic is introductory by design.

## Security and trust
- Example snippets are teaching material, not hardened production code; review before reuse.
- Keep any personal practice repos free of real credentials and production data.

## Version notes
- No numbered releases are recorded; the repository README is the living reference.
- Licence expression was not pinned in this record; verify in the repository before redistributing excerpts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | System Design Primer repository | github.com | 2026-12-11 |
| `ev-002` | System Design Primer README | github.com | 2026-12-11 |

**Unknowns:** A single licence expression for the guide text and code was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing material. The guide reflects classic interview-oriented patterns; newer managed and serverless building blocks need supplementary reading.
