---
schema_version: "2.0.0"
id: "resource:fullstackopen"
record_revision: 2
kind: "engineering_resource"
name: "Full Stack Open"
aliases: ["Full Stack Open", "fullstackopen"]
summary: "University of Helsinki open course teaching modern web development with React, TypeScript, Node.js, GraphQL, and databases through exercises."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "react", "typescript", "javascript", "fullstack", "nodejs"]
maintainer:
  name: "University of Helsinki / Full Stack Open contributors"
  type: "community"
  url: "https://fullstackopen.com/en/"
links:
  official_site: "https://fullstackopen.com/en/"
  documentation: "https://fullstackopen.com/en/part0"
  repository: "https://github.com/fullstack-hy2020/fullstack-hy2020.github.io"
  changelog: null
license:
  spdx: CC-BY-NC-SA-3.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public university open course website; exact licence expression for course materials was not pinned for this record."
  status: "unknown"
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  note: "University of Helsinki deep-web-development course covering React, state/effect patterns, Node/Express, GraphQL, SQL/NoSQL, and deployment topics."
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
    - {statement: "You want a rigorous, exercise-driven deep dive into React and modern JavaScript full-stack development.", evidence_ids: ["ev-001"]}
    - {statement: "You need server-side coverage (Node/Express, REST/GraphQL, databases) sequenced after React fundamentals.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are an absolute beginner who has never programmed; start with a fundamentals course/programming basics first.", evidence_ids: ["ev-001"]}
    - {statement: "Your stack is not JavaScript/TypeScript web development; most exercises assume that ecosystem's tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "University-grade depth and exercises for free, traded against a long, self-paced workload with no instructor pacing for casual learners.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", conditions: "Full Stack Open dedicates multiple parts to React fundamentals, hooks, routing, and state management.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:typescript", relation: "works_with", conditions: "The course includes TypeScript coverage for full-stack JavaScript applications.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:graphql", relation: "works_with", conditions: "Full Stack Open includes a GraphQL part alongside REST/Node backend topics.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "Backend parts of the course build APIs with Node.js/Express.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Course exercises run locally; use only example/test credentials in exercise apps and keep real secrets out of public exercise repositories."
evidence:
  - {id: "ev-001", claim: "The official Full Stack Open site presents the University of Helsinki course on modern web development with React and JavaScript exercises.", source_url: "https://fullstackopen.com/en/", source_tier: "tier1_official_primary", version_scope: "current course", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Full Stack Open part 0 introduces the course structure and working through parts including backend and GraphQL topics.", source_url: "https://fullstackopen.com/en/part0", source_tier: "tier1_official_primary", version_scope: "current course", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Course material is licensed under Creative Commons BY-NC-SA 3.0; free to use/distribute with attribution, commercial use forbidden without permission, per official site. (accessed 2026-12-12).", "source_url": "https://fullstackopen.com/en/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Full Stack Open repository README states the course material is licensed under Creative Commons BY-NC-SA 3.0."
    source_url: "https://github.com/fullstack-hy2020/fullstack-hy2020.github.io/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for course text/exercises was not pinned for this record on 2026-12-11; confirm on the course site before redistributing materials."
  - "Exact current part catalogue and prerequisites change over time and were not pinned for this record; check the course front page."
spec:
  resource_subtype: "learning_reference"
  format: "Online university course (readings, exercises, parts from React fundamentals to backend/GraphQL/databases)"
  intended_audience: "Aspiring/advanced web developers, CS students, career changers with programming basics"
  standard_body: "University of Helsinki"
  spec_version: null
  last_major_update: null
---

# Full Stack Open
## Overview
Full Stack Open is the University of Helsinki's open course on deep modern web development. It sequences JavaScript fundamentals into React (components, hooks, routing, state management), then backend development with Node/Express, REST and GraphQL APIs, databases (SQL and NoSQL), authentication, testing, and deployment topics. Each part combines reading with mandatory programming exercises, making it substantially more demanding than tutorial-style React introductions.

## When to use
- You want a rigorous, exercise-driven deep dive into React and modern JavaScript full-stack development.
- You need server-side coverage (Node/Express, REST/GraphQL, databases) sequenced after React fundamentals.

## When to avoid
- You are an absolute beginner who has never programmed; start with a fundamentals course/programming basics first.
- Your stack is not JavaScript/TypeScript web development; most exercises assume that ecosystem's tooling.

## Installation and setup
Nothing to install to read the course; use the hosted materials and set up Node.js locally for exercises per part 0:

```bash
# open https://fullstackopen.com/en/ and follow part 0 setup for local Node tooling
node --version
```

## Configuration and usage
Work through parts in order, completing/submitting exercises as prescribed before moving on; the later backend/GraphQL parts assume your earlier React apps exist:

```bash
# exercise workflow is per-part: create the app the part describes, implement the required features
```

Certificate/ECTS claims depend on the current University of Helsinki terms on the course site; verify those terms yourself rather than assuming them from this record.

## Limitations and trade-offs
- Long and exercise-heavy: completing the full course is a multi-week commitment, not a weekend tutorial.
- JavaScript-ecosystem-specific tooling and idioms throughout; transfer to other stacks is conceptual.
- Course parts/editions evolve; cite the edition/parts you completed.

## Security and trust
- Use throwaway accounts/databases and example credentials in exercises; never point course apps at production data.
- Apply the course's own security lessons (validation, auth) to any exercise app you later deploy publicly.

## Version notes
- No numbered latest_stable release is recorded; the hosted course site is the living reference.
- Licence expression was not pinned in this record; verify course-material terms before redistributing content.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Full Stack Open course site | fullstackopen.com | 2026-12-11 |
| `ev-002` | Full Stack Open part 0 course introduction | fullstackopen.com | 2026-12-11 |

**Unknowns:** Exact licence expression for course text/exercises was not pinned for this record on 2026-12-11; confirm on the course site before redistributing materials. Exact current part catalogue and prerequisites change over time and were not pinned for this record; check the course front page.
