---
schema_version: "2.0.0"
id: "resource:javascript30"
record_revision: 1
kind: "engineering_resource"
name: "JavaScript30"
aliases: ["JavaScript30", "JS30", "30 Day Vanilla JS Challenge"]
summary: "Project-based course building 30 vanilla-JavaScript projects in 30 days, covering DOM manipulation, arrays and objects, fetch, canvas, and browser APIs."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["javascript", "frontend", "reference"]
maintainer:
  name: "Wes Bos"
  type: "individual"
  url: "https://github.com/wesbos"
external_ids:
  github_repo: "wesbos/JavaScript30"
links:
  official_site: "https://javascript30.com/"
  documentation: null
  repository: "https://github.com/wesbos/JavaScript30"
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public course site/repository; exact licence and video access terms were not pinned for this record."
  status: "unknown"
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "HTML", "CSS"]
software_status:
  state: "active"
  note: "Wes Bos project-based challenge course: 30 vanilla-JS projects built over 30 days, with starter and finished code in the repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You learn JavaScript best by building small browser projects daily with vanilla JS and DOM APIs.", evidence_ids: ["ev-002"]}
    - {statement: "You want starter/finished code for each challenge to compare against your own implementation.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need framework-specific training (React/Vue/Angular); JavaScript30 deliberately uses vanilla JavaScript only.", evidence_ids: ["ev-001"]}
    - {statement: "You need systematic language theory or CS foundations; each challenge is a self-contained project, not a sequenced textbook.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Strong daily project momentum with vanilla JS, traded against isolated challenges and no framework/backend depth.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:javascript-info", relation: "alternative_to", conditions: "Both teach JavaScript; JavaScript30 is project/video-based vanilla challenges while JavaScript.info is a sequenced textbook with tasks.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Challenge code runs in the browser; review starter/finished examples before reusing patterns that touch DOM injection, fetch, or user input in production."
evidence:
  - {id: "ev-001", claim: "The official wesbos/JavaScript30 repository publishes the 30 Day Vanilla JS Challenge starter and finished code.", source_url: "https://github.com/wesbos/JavaScript30", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official JavaScript30 site presents a 30-day vanilla JavaScript challenge course built around daily projects.", source_url: "https://javascript30.com/", source_tier: "tier1_official_primary", version_scope: "current course", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official course page labels JavaScript30 FREE and states the videos are free as a thank-you to supporters of premium courses, per official site. (accessed 2026-12-12).", "source_url": "https://javascript30.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact licence and video access terms for course videos and code were not pinned for this record on 2026-12-11; confirm on the course site/repository before redistributing code."
  - "Exact current project list/order was not pinned day-by-day for this record; check the course site and repository folders."
spec:
  resource_subtype: "learning_reference"
  format: "Project-based video/code course (30 daily vanilla-JavaScript challenges with starter and finished code)"
  intended_audience: "Beginner/intermediate JavaScript learners, frontend developers refreshing vanilla JS and DOM skills"
  standard_body: "Wes Bos"
---

# JavaScript30
## Overview
JavaScript30 is Wes Bos\u2019s project-based course: build 30 projects in 30 days using vanilla JavaScript. Each day is a self-contained browser challenge (DOM manipulation, array/object methods, fetch, canvas, and related browser APIs) with starter code to complete and finished code to compare. It teaches by making, rather than by textbook chapters or framework tutorials.

## When to use
- You learn JavaScript best by building small browser projects daily with vanilla JS and DOM APIs.
- You want starter/finished code for each challenge to compare against your own implementation.

## When to avoid
- You need framework-specific training (React/Vue/Angular); JavaScript30 deliberately uses vanilla JavaScript only.
- You need systematic language theory or CS foundations; each challenge is a self-contained project, not a sequenced textbook.

## Installation and setup
Nothing to install beyond a browser/editor for served challenge files; follow the course site for video access, or clone the repository for starter/finished code:

```bash
git clone https://github.com/wesbos/JavaScript30.git
cd JavaScript30
ls
```

## Configuration and usage
Open a challenge starter file, implement the feature yourself before watching/reading the solution, then diff against the finished version:

```bash
# per-day workflow: starter code -> your implementation -> compare with finished code -> note the DOM/API techniques used
find . -maxdepth 2 -type d | head
```

Rebuild one favourite challenge from scratch a week later without peeking; retention comes from reproducing the DOM/event patterns, not from having watched the videos once.

## Limitations and trade-offs
- Vanilla-only scope: DOM/fundamentals fluency does not teach component frameworks, build tooling, or backend JavaScript.
- Isolated daily projects build momentum but skip cumulative architecture, testing, and code-organisation practice.
- Beginner-friendly pacing can feel shallow to experienced developers targeting advanced language semantics.

## Security and trust
- Treat example DOM/fetch code as teaching material: review escaping, `innerHTML` use, and input handling before reusing patterns in production.
- Run challenge code locally/in the browser sandbox; add no real credentials or private data to practice pages.

## Version notes
- No numbered latest_stable release is recorded; the hosted course and repository folders are the living reference.
- Licence/video access terms were not pinned in this record; verify them on the course site/repository before redistributing code.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official JavaScript30 repository (30 Day Vanilla JS Challenge) | github.com | 2026-12-11 |
| `ev-002` | Official JavaScript30 course site | javascript30.com | 2026-12-11 |

**Unknowns:** Exact licence and video access terms for course videos and code were not pinned for this record on 2026-12-11; confirm on the course site/repository before redistributing code. Exact current project list/order was not pinned day-by-day for this record; check the course site and repository folders.
