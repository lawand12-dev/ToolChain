---
schema_version: "2.0.0"
id: "resource:teach-yourself-cs"
record_revision: 2
kind: "engineering_resource"
name: "Teach Yourself Computer Science"
aliases: ["Teach Yourself Computer Science", "teachyourselfcs.com", "TeachYourselfCS"]
summary: "Self-taught guide to nine core computer-science subjects, recommending a definitive book and video lecture series for each subject and explaining why to study it."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference"]
maintainer:
  name: "Oz Nova and Teach Yourself Computer Science contributors"
  type: "community"
  url: "https://teachyourselfcs.com/"
links:
  official_site: "https://teachyourselfcs.com/"
  documentation: null
  repository: null
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public guide website; licence/access terms for each linked book or video series vary by resource and were not pinned for this record."
  status: "unknown"
platforms: ["browser", "cross-platform"]
software_status:
  state: "active"
  note: "Guide extensively updated in May 2020 per the site; recommends books and video lectures across nine core CS subjects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You are a self-taught engineer or bootcamp graduate planning to fill foundational CS gaps subject by subject.", evidence_ids: ["ev-001"]}
    - {statement: "You need a curated choice of textbook or video lecture series per subject, with the reasoning for each recommendation.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You are entirely new to programming; the guide states it is not designed for beginners and assumes competent-programmer starting knowledge.", evidence_ids: ["ev-001"]}
    - {statement: "You need interactive exercises, grading, or a cohort; the guide recommends external books/videos rather than teaching interactively itself.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "One opinionated, sequenced map across nine subjects, traded against a heavy multi-topic commitment and dependence on external resources.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: "resource:freecodecamp", relation: "alternative_to", conditions: "The guide itself contrasts freeCodeCamp as programming-focused while the guide targets deeper computer-science subjects.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:cs50", relation: "alternative_to", conditions: "CS50 is a structured taught course; Teach Yourself Computer Science is a self-study reading/viewing guide across subjects.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Reference guide only; follow linked third-party books/videos critically, check current editions/pricing, and never enter production secrets into linked tools."
evidence:
  - {id: "ev-001", claim: "The Teach Yourself Computer Science site presents nine core CS subjects, each with why-to-study rationale and recommended book/video lecture series.", source_url: "https://teachyourselfcs.com/", source_tier: "tier1_official_primary", version_scope: "current guide", observed_at: "2026-12-11"}
  - {"id": "ev-002", "claim": "Official pricing page states: Site is a free guide list stating many suggested textbooks are freely available online (others suggested buying used), per official site page. (accessed 2026-12-12).", "source_url": "https://teachyourselfcs.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "The 2016 version page states this guide version was written in 2016 with only minor updates since, and directs readers to the current guide for the latest recommendations.", "source_url": "https://teachyourselfcs.com/2016/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-16"}
unknowns:
  - "Licence/access terms vary for each linked book and video resource and were not pinned for this record on 2026-12-11; confirm per resource before redistributing materials."
  - "Recommended editions and links change over time and were not pinned resource-by-resource for this record; check the guide for your subject list."
spec:
  resource_subtype: "learning_reference"
  format: "Curated self-study guide (subject rationale plus recommended textbook and video lecture series per topic)"
  intended_audience: "Self-taught software engineers, bootcamp graduates, CS students supplementing formal education"
  standard_body: "Oz Nova and Myles Byrne"
  spec_version: null
  last_major_update: null
---

# Teach Yourself Computer Science
## Overview
Teach Yourself Computer Science is a guide for self-taught engineers and bootcamp graduates who want a world-class CS education without a degree program. For each of nine core subjects it answers which subjects to learn and why, and names the best book or video lecture series for that subject. The TL;DR is to study all nine subjects in roughly the presented order, using the suggested textbook or videos (ideally both), aiming for substantial study per topic.

## When to use
- You are a self-taught engineer or bootcamp graduate planning to fill foundational CS gaps subject by subject.
- You need a curated choice of textbook or video lecture series per subject, with the reasoning for each recommendation.

## When to avoid
- You are entirely new to programming; the guide states it is not designed for beginners and assumes competent-programmer starting knowledge.
- You need interactive exercises, grading, or a cohort; the guide recommends external books/videos rather than teaching interactively itself.

## Installation and setup
Nothing to install; read the guide online and obtain the recommended book/video resource for your first subject:

```bash
# open https://teachyourselfcs.com/ and pick your first subject from the nine-subject table
```

## Configuration and usage
Sequence subjects roughly as listed, allowing later subjects to build on earlier ones; the guide notes prerequisites such as computer architecture before operating systems or databases, and networking/operating systems before distributed systems:

```text
Programming -> Computer Architecture -> Algorithms and Data Structures
-> Math for CS -> Operating Systems -> Computer Networking
-> Databases -> Languages and Compilers -> Distributed Systems
```

For each subject, work through the cited book or lecture series actively (exercises/labs included), rather than only reading the guide summaries.

## Limitations and trade-offs
- Depth over speed: the full path is a multi-year, heavy commitment, and the guide itself offers a narrowed two-book fallback for overwhelmed readers.
- Recommendations are curated opinion, not an accredited syllabus; resource editions and links age.
- Self-study provides no grading, cohort, or credential — pair it with projects or community review to evidence learning.

## Security and trust
- Linked books, videos, and courseware vary in quality and terms; verify authorship, edition, and access terms before paying or trusting security-sensitive material.
- Download course code only from the linked/publisher sources and review scripts before running them locally.

## Version notes
- No numbered latest_stable release is recorded; the site notes the guide was extensively updated in May 2020, with a prior version kept separately.
- Licence/access terms vary per linked resource and were not pinned in this record; verify them per resource.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Teach Yourself Computer Science guide (nine subjects) | teachyourselfcs.com | 2026-12-11 |

**Unknowns:** Licence/access terms vary for each linked book and video resource and were not pinned for this record on 2026-12-11; confirm per resource before redistributing materials. Recommended editions and links change over time and were not pinned resource-by-resource for this record; check the guide for your subject list.
