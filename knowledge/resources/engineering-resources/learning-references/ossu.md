---
schema_version: "2.0.0"
id: "resource:ossu"
record_revision: 2
kind: "engineering_resource"
name: "OSSU Computer Science"
aliases: ["OSSU", "Open Source Society University CS", "OSSU CS"]
summary: "Community-curated open-source computer-science curriculum (OSSU CS) sequencing free courses and texts from foundations through advanced electives for self-directed study."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "documentation"]
maintainer:
  name: "Open Source Society University contributors"
  type: "community"
  url: "https://github.com/ossu"
external_ids:
  github_repo: "ossu/computer-science"
links:
  official_site: null
  documentation: https://cs.ossu.dev
  repository: "https://github.com/ossu/computer-science"
  changelog: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public community curriculum repository; linked third-party courses have their own costs/terms per course and were not pinned as one expression."
  status: "unknown"
platforms: ["browser", "cross-platform"]
software_status:
  state: "active"
  note: "Community-maintained curriculum roadmap; linked external courses and sequences change over time."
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
    - {statement: "You are a self-directed learner who wants a sequenced, free-course roadmap through computer-science topics instead of picking resources ad hoc.", evidence_ids: ["ev-001"]}
    - {statement: "You cross-check your self-study coverage against a community foundations-to-electives curriculum map.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need accredited credit, a degree, or a certificate; OSSU is a community roadmap with no credentialing.", evidence_ids: ["ev-001"]}
    - {statement: "You want one textbook/code-along course; OSSU aggregates external courses and texts whose quality and availability vary individually.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Structured free sequencing across CS, traded against heterogeneous external course quality, availability drift, and no instructor support.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: "resource:cs50", relation: "works_with", conditions: "Learners commonly pair a sequenced OSSU foundations path with a structured introductory course such as CS50 for guided lectures/problem sets.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:the-odin-project", relation: "alternative_to", conditions: "Both are free structured learning paths; OSSU sequences university courses by topic while The Odin Project teaches web development through project-based lessons.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:you-dont-know-js", relation: "alternative_to", conditions: "Both are free learning references; OSSU sequences a full computer science curriculum while You Don't Know JS is a book series on JavaScript language mechanisms.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "The roadmap links out to third-party courses; verify each provider, price, and terms before enrolling, and never reuse credentials across course sites."
evidence:
  - {id: "ev-001", claim: "The official ossu/computer-science repository publishes the OSSU Computer Science community curriculum sequencing free courses and texts by topic.", source_url: "https://github.com/ossu/computer-science", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-002", "claim": "Official ossu/computer-science LICENSE file states the MIT license terms.", "source_url": "https://raw.githubusercontent.com/ossu/computer-science/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "Official pricing page states: Repository is MIT licensed and states all or nearly all course material is available for free (some graded courses may charge), per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/ossu/computer-science", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official ossu/computer-science repository publishes the OSSU Computer Science curriculum sequencing free courses by topic."
    source_url: "https://github.com/ossu/computer-science"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact course sequence, links, and availability change over time and were not pinned for this record on 2026-12-11; cite the repository commit/date you followed."
  - "Licence/cost terms are per linked third-party course and were not pinned as a single expression for this record."
spec:
  resource_subtype: "learning_reference"
  format: "Community curriculum roadmap (sequenced links to external free courses, textbooks, and projects organized by CS topic)"
  intended_audience: "Self-taught CS learners, career-switching engineers, students supplementing coursework"
  standard_body: "OSSU contributors"
---

# OSSU Computer Science
## Overview
OSSU Computer Science is the Open Source Society University's community-curated curriculum for learning computer science from free resources. It sequences external courses, textbooks, and projects from foundations (programming, CS math, systems) through advanced electives, so self-directed learners get an ordered roadmap instead of a pile of disconnected links. The curriculum itself is maintained openly in the ossu/computer-science repository; the actual teaching happens in the linked third-party courses.

## When to use
- You are a self-directed learner who wants a sequenced, free-course roadmap through computer-science topics instead of picking resources ad hoc.
- You cross-check your self-study coverage against a community foundations-to-electives curriculum map.

## When to avoid
- You need accredited credit, a degree, or a certificate; OSSU is a community roadmap with no credentialing.
- You want one textbook/code-along course; OSSU aggregates external courses and texts whose quality and availability vary individually.

## Installation and setup
Nothing to install to start: read the curriculum in the repository and follow its links to each course:

```bash
git clone https://github.com/ossu/computer-science.git
cd computer-science
ls
```

Clone or bookmark a pinned commit if you want a stable plan, because community roadmaps are edited continuously.

## Configuration and usage
Work through the roadmap in its sequenced sections, completing each linked course's own assignments/projects rather than only watching/reading:

```text
per-section workflow: roadmap topic -> linked free course/text -> its exercises/projects -> next section
```

Keep a personal log of completed sections and gaps; when a linked course disappears or changes, substitute an equivalent from the same topic area and note the substitution.

## Limitations and trade-offs
- Structured free sequencing across CS, traded against heterogeneous external course quality, availability drift, and no instructor support.
- It is a map, not a course: motivation, pacing, and feedback depend entirely on you and each linked provider.
- Some linked resources are university/legacy pages that can rot or move; the roadmap is community-edited, so pin the commit you follow.

## Security and trust
- The roadmap links out to third-party courses; verify each provider, price, and terms before enrolling, and never reuse credentials across course sites.
- Download course materials only from the linked provider pages and scan any executable/project starter code before running it.
- "Free" in the roadmap means no tuition for the linked resource as listed; certificates or paid tiers, where offered, are the provider's separate terms.

## Version notes
- No numbered latest_stable release is recorded; the repository is the living roadmap for the current sequence.
- Licence/cost terms are per linked third-party course and were not pinned as one expression in this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ossu/computer-science curriculum repository | github.com | 2026-12-11 |

**Unknowns:** Exact course sequence, links, and availability change over time and were not pinned for this record on 2026-12-11; cite the repository commit/date you followed. Licence/cost terms are per linked third-party course and were not pinned as a single expression for this record.
