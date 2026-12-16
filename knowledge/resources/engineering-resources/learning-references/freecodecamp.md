---
schema_version: 2.0.0
id: resource:freecodecamp
record_revision: 3
kind: engineering_resource
name: freeCodeCamp
aliases:
  - freecodecamp
  - free code camp
summary: Free interactive learning platform with structured curricula and coding projects covering web development, JavaScript, Python, and more.
primary_category: engineering-resources
subcategory: learning-references
tags:
  - javascript
  - frontend
  - reference
  - open-source
  - typescript
  - python
maintainer:
  name: freeCodeCamp community
  type: foundation
  url: https://www.freecodecamp.org
external_ids:
  github_repo: freeCodeCamp/freeCodeCamp
links:
  official_site: https://www.freecodecamp.org/
  documentation: https://www.freecodecamp.org/learn/
  repository: https://github.com/freeCodeCamp/freeCodeCamp
  changelog: https://github.com/freeCodeCamp/freeCodeCamp/releases
license:
  spdx: BSD-3-Clause
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Free learning platform under the BSD-3-Clause licence for the open-source codebase.
  status: verified
platforms:
  - browser
  - cross-platform
languages:
  - JavaScript
  - TypeScript
  - Python
  - HTML
  - CSS
software_status:
  state: active
  note: Large open-source curriculum platform (lessons, projects, certifications) maintained by the freeCodeCamp organisation.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You learn front-end/JavaScript fundamentals through interactive lessons and project certifications at no cost.
      evidence_ids:
        - ev-002
    - statement: You run a study group/bootcamp prep needing a structured, self-paced curriculum with checks.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need vendor/production depth beyond fundamentals; pair freeCodeCamp with official framework documentation.
      evidence_ids:
        - ev-002
    - statement: You need offline-first study material only; the primary experience is the hosted interactive site.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Free, sequenced interactive curriculum at scale, traded against introductory depth per topic.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:react
    relation: works_with
    conditions: freeCodeCamp's front-end libraries curriculum includes React among its project-based sections.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:python
    relation: works_with
    conditions: freeCodeCamp curriculum includes Python/data-science certifications alongside web development tracks.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:nodejs
    relation: works_with
    conditions: freeCodeCamp's curriculum includes Node.js and backend API tracks alongside its front-end tracks.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: static_reference
  permissions_required: []
  trust_notes: Learning platform runs code exercises in the browser; do not enter real credentials or secrets into exercise workspaces.
evidence:
  - id: ev-001
    claim: The official freeCodeCamp/freeCodeCamp repository publishes the freeCodeCamp learning platform codebase under the BSD-3-Clause licence.
    source_url: https://github.com/freeCodeCamp/freeCodeCamp
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: The official freeCodeCamp learn page presents its interactive curriculum and certifications across web development topics.
    source_url: https://www.freecodecamp.org/learn/
    source_tier: tier4_community_unverified
    version_scope: current curriculum
    observed_at: '2026-12-11'
  - id: ev-003
    claim: The official freeCodeCamp/freeCodeCamp LICENSE.md file presents the BSD-3-Clause terms governing the learning platform codebase.
    source_url: https://github.com/freeCodeCamp/freeCodeCamp/blob/main/LICENSE.md
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-15'
unknowns:
  - Exact curriculum/certification catalogue changes over time and was not pinned for this record on 2026-12-11; check the learn page for current tracks.
spec:
  resource_subtype: learning_reference
  format: Interactive web curriculum (lessons, coding challenges, projects, certifications) with open-source platform code
  intended_audience: Self-taught developers, career changers, students, study-group organisers
  standard_body: freeCodeCamp organisation
  spec_version: null
  last_major_update: null
---

# freeCodeCamp
## Overview
freeCodeCamp is a free, open-source learning platform offering structured, interactive curricula. Learners progress through lessons and coding challenges with in-browser editors, build projects, and earn certifications across Responsive Web Design, JavaScript Algorithms and Data Structures, Front End Development Libraries (including React), Python/data topics, and more. The platform code and curriculum live in the public freeCodeCamp/freeCodeCamp repository.

## When to use
- You learn front-end/JavaScript fundamentals through interactive lessons and project certifications at no cost.
- You run a study group/bootcamp prep needing a structured, self-paced curriculum with checks.

## When to avoid
- You need vendor/production depth beyond fundamentals; pair freeCodeCamp with official framework documentation.
- You need offline-first study material only; the primary experience is the hosted interactive site.

## Installation and setup
Nothing to install to learn; use the hosted curriculum. To work on the platform/curriculum code itself, clone the repository:

```bash
git clone https://github.com/freeCodeCamp/freeCodeCamp.git
cd freeCodeCamp
ls
```

## Configuration and usage
Pick a certification track on the learn page and work sequentially; challenges check your in-browser code as you go:

```bash
# no local command needed for learners: open https://www.freecodecamp.org/learn/
# for contributors, follow the repo CONTRIBUTING guide for local dev setup
```

Treat certificates as study milestones, not job guarantees; complement projects with a portfolio of original work.

## Limitations and trade-offs
- Breadth-first fundamentals: advanced production topics need deeper primary documentation.
- Guided challenges optimise for completion; unsolved, open-ended practice must come from your own projects.
- Curriculum tracks change over time; cite the track/version you completed in applications.

## Security and trust
- Never paste real API keys, passwords, or production data into browser exercise editors.
- Review third-party tutorial forks before running their local setup scripts with credentials.

## Version notes
- No numbered latest_stable release is recorded; the hosted learn pages are the living curriculum reference.
- Platform code is BSD-3-Clause licensed; check per-asset terms before redistributing curriculum content.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official freeCodeCamp repository and BSD-3-Clause licence | github.com | 2026-12-11 |
| `ev-002` | Official freeCodeCamp learn/curriculum page | freecodecamp.org | 2026-12-11 |

**Unknowns:** Exact curriculum/certification catalogue changes over time and was not pinned for this record on 2026-12-11; check the learn page for current tracks.
