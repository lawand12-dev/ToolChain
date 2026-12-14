---
schema_version: "2.0.0"
id: "resource:javascript-info"
record_revision: 1
kind: "engineering_resource"
name: "JavaScript.info"
aliases: ["javascript.info", "javascript tutorial"]
summary: "Free modern JavaScript textbook covering the language from basics to advanced topics, with tasks and interactive examples."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["javascript", "reference", "frontend", "documentation"]
maintainer:
  name: "Ilya Kantor and contributors"
  type: "individual"
  url: "https://javascript.info"
external_ids:
  github_repo: "javascript-tutorial/en.javascript.info"
links:
  official_site: "https://javascript.info/"
  documentation: null
  repository: "https://github.com/javascript-tutorial/en.javascript.info"
license:
  spdx: CC-BY-NC-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free online textbook published in a public repository; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "Markdown", "HTML"]
software_status:
  state: "active"
  note: "Long-running community textbook (formerly learn.javascript.ru lineage) covering modern JS with tasks and solutions."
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
    - {statement: "You want a structured modern-JavaScript tutorial from fundamentals through async, DOM, and advanced language topics.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer reading-first learning with runnable examples and end-of-chapter tasks/solutions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Node.js/server-side JavaScript depth; this textbook centres on the browser language itself.", evidence_ids: ["ev-002"]}
    - {statement: "You need the normative ECMAScript specification; MDN/spec text is authoritative for edge-case semantics.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Sequenced, example-rich tutorial with tasks, traded against browser focus and non-normative explanations.", evidence_ids: ["ev-001", "ev-002"]}
relationships: []
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Tutorial examples run in the browser sandbox of the site; never adapt demo code handling secrets into production without review."
evidence:
  - {id: "ev-001", claim: "The official javascript-tutorial/en.javascript.info repository publishes the JavaScript.info textbook source.", source_url: "https://github.com/javascript-tutorial/en.javascript.info", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The JavaScript.info site presents a modern JavaScript tutorial covering the language, browser APIs, and advanced topics with tasks.", source_url: "https://javascript.info/", source_tier: "tier1_official_primary", version_scope: "current site", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: LICENSE.md states the tutorial is licensed to almost everyone for free; short license includes Attribution and NonCommercial elements, per official repo. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/javascript-tutorial/en.javascript.info/master/LICENSE.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:javascript-info: license.spdx (source: https://raw.githubusercontent.com/javascript-tutorial/en.javascript.info/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/javascript-tutorial/en.javascript.info/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for textbook text and code examples was not pinned for this record on 2026-12-11; confirm in the repository before redistributing excerpts."
  - "Topic coverage changes over time and was not pinned section-by-section for this record; check the site table of contents."
spec:
  resource_subtype: "learning_reference"
  format: "Online textbook (Markdown source in a Git repository) with runnable examples and tasks"
  intended_audience: "JavaScript learners, front-end developers refreshing fundamentals, self-taught engineers"
  standard_body: "Ilya Kantor and javascript-tutorial contributors"
  spec_version: null
  last_major_update: null
---

# JavaScript.info
## Overview
JavaScript.info is a free, in-depth modern JavaScript textbook. It sequences the language from first principles (values, functions, objects) through advanced topics such as closures, promises/async, prototypes/classes, modules, and browser/DOM APIs, pairing explanations with runnable examples and tasks that include solutions. The full English source lives in the javascript-tutorial/en.javascript.info Git repository.

## When to use
- You want a structured modern-JavaScript tutorial from fundamentals through async, DOM, and advanced language topics.
- You prefer reading-first learning with runnable examples and end-of-chapter tasks/solutions.

## When to avoid
- You need Node.js/server-side JavaScript depth; this textbook centres on the browser language itself.
- You need the normative ECMAScript specification; MDN/spec text is authoritative for edge-case semantics.

## Installation and setup
Nothing to install to read the textbook online. To read or contribute locally, clone the source repository:

```bash
git clone https://github.com/javascript-tutorial/en.javascript.info.git
cd en.javascript.info
ls
```

## Configuration and usage
Work through the table of contents linearly for a first pass, doing each task before opening its solution:

```bash
# browse the hosted copy (recommended): https://javascript.info/
# local source folders mirror the site's chapter structure
find . -maxdepth 2 -name "index.md" | head
```

Use the hosted site's runnable examples for interactive sections; local clones are primarily for contribution/offline reading.

## Limitations and trade-offs
- Tutorial prose simplifies edge cases; verify production-critical semantics against MDN or the ECMAScript spec.
- Browser-centric coverage leaves Node.js APIs and tooling to other resources.
- Depth varies by chapter; advanced sections assume the earlier material is solid.

## Security and trust
- Example code is teaching material: review before reusing patterns that touch DOM, HTML injection, or network calls.
- Keep practice snippets free of real credentials, tokens, and production endpoints.

## Version notes
- No numbered latest_stable release is recorded; the hosted site and repository `master` content are the living reference.
- Licence expression was not pinned in this record; verify in the repository before redistributing excerpts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official JavaScript.info textbook repository | github.com | 2026-12-11 |
| `ev-002` | Official JavaScript.info site | javascript.info | 2026-12-11 |

**Unknowns:** Exact licence expression for textbook text and code examples was not pinned for this record on 2026-12-11; confirm in the repository before redistributing excerpts. Topic coverage changes over time and was not pinned section-by-section for this record; check the site table of contents.
