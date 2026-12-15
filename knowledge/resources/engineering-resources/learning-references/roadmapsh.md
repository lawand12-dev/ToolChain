---
schema_version: "2.0.0"
id: "resource:roadmapsh"
record_revision: 2
kind: "engineering_resource"
name: "roadmap.sh"
aliases: ["roadmap.sh", "roadmapsh"]
summary: "Community roadmaps visualising developer learning paths and recommended resources for tracks such as frontend, backend, DevOps, and AI."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "frontend", "fullstack", "javascript", "typescript"]
maintainer:
  name: "Kamran Ahmed and roadmap.sh contributors"
  type: "community"
  url: "https://github.com/kamranahmedse"
external_ids:
  github_repo: "kamranahmedse/roadmap.sh"
links:
  official_site: "https://roadmap.sh/"
  documentation: "https://roadmap.sh/roadmaps"
  repository: "https://github.com/kamranahmedse/roadmap.sh"
  changelog: "https://github.com/kamranahmedse/roadmap.sh/releases"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Public community roadmaps website/repository; exact licence expression was not pinned for this record."
  status: "unknown"
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Roadmap Pro for teams: $10/seat/month billed annually ($120/seat/year, minimum 3 seats) with 7-day free trial; individual Pro pricing shown on the premium page.'
platforms: ["browser", "cross-platform"]
software_status:
  state: "active"
  note: "Open-source roadmap website with interactive developer learning-path charts (frontend, backend, full-stack, AI, and more)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You need a visual map of what to learn next for a role/track and which topics exist at each stage.", evidence_ids: ["ev-002"]}
    - {statement: "You plan a study path or curriculum and want a community-maintained topic checklist to sequence resources against.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need interactive exercises/grading; roadmap.sh maps topics and links resources, while course platforms provide practice.", evidence_ids: ["ev-002"]}
    - {statement: "You need a single authoritative syllabus for a job/employer; roadmaps are community opinion, not a contract.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Broad, navigable topic maps at a glance, traded against shallow per-topic depth and opinionated ordering.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:freecodecamp", relation: "alternative_to", conditions: "Both are public structured learning references; roadmap.sh visualizes paths/topics while freeCodeCamp provides interactive lessons.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:system-design-primer", relation: "alternative_to", conditions: "Both are free developer learning references; roadmap.sh provides role roadmaps while System Design Primer explains system design topics.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "resource:the-odin-project", relation: "alternative_to", conditions: "Both are free structured learning paths; roadmap.sh maps topics visually while The Odin Project teaches with projects and lessons.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Reference site only; follow linked third-party resources critically and never enter production secrets into community tools or forks."
evidence:
  - {id: "ev-001", claim: "The official kamranahmedse/roadmap.sh repository publishes the roadmap.sh website and roadmap content.", source_url: "https://github.com/kamranahmedse/roadmap.sh", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official roadmap.sh roadmaps page lists developer learning-path roadmaps across tracks.", source_url: "https://roadmap.sh/roadmaps", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official premium page states the free plan gives one-time allowances (20 AI chats, 2 AI courses with 5 lessons, 2 guides, 2 roadmaps, 2 quizzes) and Pro removes those limits. (accessed 2026-12-12).", "source_url": "https://roadmap.sh/premium", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official developer-roadmap license file states project text and images are protected by copyright and allowed for personal use."
    source_url: "https://raw.githubusercontent.com/nilbuild/developer-roadmap/master/license"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to resource:roadmapsh: pricing.tiers (source: https://roadmap.sh/teams).'
    source_url: https://roadmap.sh/teams
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for site code/content was not pinned for this record on 2026-12-11; confirm in the repository before redistributing roadmap content."
  - "Exact current roadmap catalogue (tracks/topics) changes over time and was not pinned for this record; check the roadmaps page."
spec:
  resource_subtype: "learning_reference"
  format: "Interactive visual roadmaps (topic charts with resource links) published as a website with open-source content/code"
  intended_audience: "Self-taught developers, students, career changers, mentors, study-group organisers"
  standard_body: "roadmap.sh contributors"
  spec_version: null
  last_major_update: null
---

# roadmap.sh
## Overview
roadmap.sh publishes interactive, visual roadmaps for developer careers and learning tracks such as frontend, backend, full-stack, DevOps, and AI/data roles. Each roadmap charts topics in suggested learning order with links to resources for going deeper, and the site content/code lives in the public kamranahmedse/roadmap.sh repository. It answers "what exists and in what order should I approach it?" rather than teaching by exercises.

## When to use
- You need a visual map of what to learn next for a role/track and which topics exist at each stage.
- You plan a study path or curriculum and want a community-maintained topic checklist to sequence resources against.

## When to avoid
- You need interactive exercises/grading; roadmap.sh maps topics and links resources, while course platforms provide practice.
- You need a single authoritative syllabus for a job/employer; roadmaps are community opinion, not a contract.

## Installation and setup
Nothing to install to browse roadmaps; use the hosted site. To work on site/roadmap content, clone the repository:

```bash
git clone https://github.com/kamranahmedse/roadmap.sh.git
cd roadmap.sh
ls
```

## Configuration and usage
Pick a track on the roadmaps page, work top-down through nodes, and use each node's linked resources for actual study/projects; track your own progress externally if you need a record:

```bash
# no local command needed for learners: open https://roadmap.sh/roadmaps
```

Treat the chart as a checklist to explore, not a hiring guarantee; validate target-role expectations against real job postings and portfolio work.

## Limitations and trade-offs
- Topic breadth over depth: nodes name what to learn, but mastery requires external courses, docs, and projects.
- Ordering reflects community consensus and can lag or overshoot industry practice for specific teams.
- Roadmap lists change over time; cite the track you followed when presenting a learning plan.

## Security and trust
- Vetted linked resources still vary in quality; check authorship/dates before trusting tutorials for security-sensitive topics.
- Never paste credentials, tokens, or private code into third-party tools linked from learning pages.

## Version notes
- No numbered latest_stable release is recorded; the hosted roadmaps are the living reference.
- Licence expression was not pinned in this record; verify repository terms before redistributing roadmap content.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official roadmap.sh repository | github.com | 2026-12-11 |
| `ev-002` | Official roadmap.sh roadmaps listing | roadmap.sh | 2026-12-11 |

**Unknowns:** Exact licence expression for site code/content was not pinned for this record on 2026-12-11; confirm in the repository before redistributing roadmap content. Exact current roadmap catalogue (tracks/topics) changes over time and was not pinned for this record; check the roadmaps page.
