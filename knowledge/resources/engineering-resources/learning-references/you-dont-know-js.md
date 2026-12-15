---
schema_version: "2.0.0"
id: "resource:you-dont-know-js"
record_revision: 2
kind: "engineering_resource"
name: "You Don't Know JS (book series)"
aliases: ["You Don't Know JS", "YDKJS", "You-Dont-Know-JS"]
summary: "Book series diving deep into core JavaScript mechanisms such as scope, closures, this and prototypes, types, async patterns, and modern ES features beyond syntax basics."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["javascript", "reference"]
maintainer:
  name: "Kyle Simpson"
  type: "individual"
  url: "https://github.com/getify"
external_ids:
  github_repo: "getify/You-Dont-Know-JS"
links:
  official_site: null
  documentation: https://www.amazon.com/dp/B085XXCJ7X
  repository: "https://github.com/getify/You-Dont-Know-JS"
  changelog: null
license:
  spdx: CC-BY-NC-ND-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Book series published in a public repository and in print/ebook editions; exact licence/access terms per edition were not pinned for this record."
  status: "unknown"
platforms: ["browser", "cross-platform"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Book series on the JavaScript language (2 published editions per the repository description), published openly in Markdown."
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
    - {statement: "You already write JavaScript syntax but want deep understanding of scope, closures, this/prototypes, types, and async behaviour.", evidence_ids: ["ev-001"]}
    - {statement: "You prefer reading long-form book chapters in Markdown, with exercises, over video or interactive-course formats.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You are learning JavaScript for the very first time and need syntax-first beginner scaffolding before language-mechanism depth.", evidence_ids: ["ev-001"]}
    - {statement: "You need a browser/Node API reference; the series focuses on language mechanisms, so use MDN/API docs for platform surfaces.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Unusually deep, mechanism-first explanations by a single expert voice, traded against dense long-form reading and overlapping editions to choose between.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: "resource:javascript-info", relation: "alternative_to", conditions: "Both are JavaScript learning references; You Don't Know JS dives into language mechanisms as books, while JavaScript.info is a sequenced interactive textbook.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:the-odin-project", relation: "alternative_to", conditions: "Both are free JavaScript learning paths; You Don't Know JS is a book series on language mechanisms while The Odin Project is a project-based web development curriculum.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "The JavaScript language mechanisms covered in the books apply directly to programming Node.js applications.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Book code examples are teaching material; test snippets in a sandbox and review any pattern touching prototypes, evaluation, or DOM before production use."
evidence:
  - {id: "ev-001", claim: "The official getify/You-Dont-Know-JS repository publishes Kyle Simpson's book series (2 published editions) on the JavaScript language.", source_url: "https://github.com/getify/You-Dont-Know-JS", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-002", "claim": "Official pricing page states: Repo states the books can be read online entirely for free and are licensed CC BY-NC-ND 4.0, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/getify/You-Dont-Know-JS", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-003"
    claim: "Official getify/You-Dont-Know-JS repository publishes the You Don't Know JS book series."
    source_url: "https://github.com/getify/You-Dont-Know-JS"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official getify/You-Dont-Know-JS LICENSE.txt states the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International terms."
    source_url: "https://raw.githubusercontent.com/getify/You-Dont-Know-JS/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence/access terms vary by edition and format and were not pinned for this record on 2026-12-11; confirm in the repository before redistributing book text."
  - "Which edition's book titles/order to follow was not pinned for this record; check the repository contents for the edition you read."
spec:
  resource_subtype: "learning_reference"
  format: "Book series on JavaScript language mechanisms (Markdown books in a Git repository, plus print/ebook editions)"
  intended_audience: "JavaScript developers deepening language fluency, interview-preparation readers, front-end engineers"
  standard_body: "Kyle Simpson"
---

# You Don't Know JS (book series)
## Overview
You Don\u2019t Know JS is Kyle Simpson\u2019s book series on the JavaScript language, published openly in Markdown in the getify/You-Dont-Know-JS repository across 2 published editions. Rather than a syntax-first tutorial, the books dive into how JavaScript actually works — scope and closures, `this` and object prototypes, types and coercion, async patterns, and modern ES features — with exercises to consolidate each mechanism.

## When to use
- You already write JavaScript syntax but want deep understanding of scope, closures, this/prototypes, types, and async behaviour.
- You prefer reading long-form book chapters in Markdown, with exercises, over video or interactive-course formats.

## When to avoid
- You are learning JavaScript for the very first time and need syntax-first beginner scaffolding before language-mechanism depth.
- You need a browser/Node API reference; the series focuses on language mechanisms, so use MDN/API docs for platform surfaces.

## Installation and setup
Nothing to install to read the books; browse the repository Markdown online, or clone it for offline reading/search:

```bash
git clone https://github.com/getify/You-Dont-Know-JS.git
cd You-Dont-Know-JS
ls
```

Run book snippets in your browser console or a Node REPL while reading; no project scaffold is part of the series.

## Configuration and usage
Read one book in order, typing through its examples and doing the exercises before moving to the next mechanism topic:

```bash
# per-chapter workflow: read -> run snippets in console/REPL -> exercises -> summarise the mechanism in your own words
grep -R "exercise" -n . | head
```

Pick a single edition to follow consistently (see Version notes) and keep notes on the mental models (scope chain, prototype chain, coercion rules) rather than memorising surface syntax.

## Limitations and trade-offs
- Dense, single-author long-form can be slow going; it rewards careful reading over skimming for API answers.
- Two published editions overlap in territory with different organisation/titles, so readers must choose an edition deliberately.
- Language-mechanism focus leaves DOM/browser APIs, frameworks, and tooling to other resources.

## Security and trust
- Treat example code as teaching material: examples demonstrating prototype/eval/coercion edge cases must not be copied into production unreviewed.
- Run experiments in a console/sandbox with toy data; never paste production secrets into snippet playgrounds.
- Verify current semantics against MDN/engine behaviour for production-critical edge cases, as language editions evolve.

## Version notes
- No numbered latest_stable release is recorded; the repository describes 2 published editions — cite the edition/book you read.
- Licence/access terms vary by edition and format and were not pinned in this record; verify them in the repository before redistributing text.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official You-Dont-Know-JS repository and book series | github.com | 2026-12-11 |

**Unknowns:** Exact licence/access terms vary by edition and format and were not pinned for this record on 2026-12-11; confirm in the repository before redistributing book text. Which edition's book titles/order to follow was not pinned for this record; check the repository contents for the edition you read.
