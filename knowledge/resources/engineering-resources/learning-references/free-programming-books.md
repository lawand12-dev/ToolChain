---
schema_version: "2.0.0"
id: "resource:free-programming-books"
record_revision: 2
kind: "engineering_resource"
name: "Free Programming Books (EbookFoundation)"
aliases: ["free-programming-books", "Ebook Foundation free programming books"]
summary: "Community-maintained index of free programming books, courses, and interactive resources across languages and topics, published by the Ebook Foundation."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "documentation"]
maintainer:
  name: "Ebook Foundation contributors"
  type: "community"
  url: "https://github.com/EbookFoundation"
external_ids:
  github_repo: "EbookFoundation/free-programming-books"
links:
  official_site: "https://ebookfoundation.github.io/free-programming-books/"
  documentation: "https://github.com/EbookFoundation/free-programming-books/blob/HEAD/README.md"
  repository: "https://github.com/EbookFoundation/free-programming-books"
  changelog: null
license:
  spdx: "CC-BY-4.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public index; each linked book/course carries its own licence and access terms, not pinned here as one expression."
  status: "unknown"
platforms: ["browser", "cross-platform"]
software_status:
  state: "active"
  note: "Continuously updated community index with lists by language/topic plus courses and interactive tutorials."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You look for a free book or course on a specific programming language or topic to learn from directly.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You browse multiple free references on one topic before choosing which text to work through.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need one sequenced curriculum path; this is a categorized index, so you must choose and order resources yourself.", evidence_ids: ["ev-001"]}
    - {statement: "You treat index inclusion as a single licence or quality guarantee; each linked work has its own terms and uneven depth.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Breadth of free, categorized resources, traded against uneven quality, duplication, and per-resource licence variation.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "The index includes language-specific book lists, including Python, alongside other languages and topics.", status: "conditional", evidence_ids: ["ev-001"]}
  - target_id: "resource:roadmapsh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are free learning resources; this index lists books and courses by language and topic while roadmap.sh guides learners through structured skill paths."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-005"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The book lists are maintained as files in a Git repository that contributors clone and update through Git."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Index presence is not a redistribution licence: verify each linked work's licence and download safety at its source before using or sharing it."
evidence:
  - {id: "ev-001", claim: "The official EbookFoundation/free-programming-books repository publishes community lists of free programming books and courses by language and topic.", source_url: "https://github.com/EbookFoundation/free-programming-books", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Ebook Foundation project site presents the free programming books index for browsing by language/topic.", source_url: "https://ebookfoundation.github.io/free-programming-books/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official EbookFoundation/free-programming-books LICENSE file is the Creative Commons Attribution 4.0 International text.", source_url: "https://raw.githubusercontent.com/EbookFoundation/free-programming-books/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Each file in the repository is licensed under CC BY 4.0 and the list is of freely available programming books, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/EbookFoundation/free-programming-books", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official roadmap.sh site presents developer roadmaps and learning resources.", source_url: "https://roadmap.sh/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Per-resource licence, quality, and availability vary and were not pinned resource-by-resource for this record on 2026-12-11; confirm at each linked source."
  - "List organization and entries change continuously; cite the date/commit consulted if you rely on a specific listing."
spec:
  resource_subtype: "learning_reference"
  format: "Community index website/repository of categorized links to free programming books, courses, and interactive resources"
  intended_audience: "Programmers looking for free books/courses by language or topic, self-directed learners"
  standard_body: "Ebook Foundation contributors"
---

# Free Programming Books (EbookFoundation)
## Overview
Free Programming Books is the Ebook Foundation's community-maintained index of free programming books, courses, and interactive resources. Resources are categorized by programming language and by topic (including cheat sheets and interactive tutorials/playgrounds), spanning many languages beyond a single ecosystem. It is an index maintained in the open: the repository holds the lists, and the project site presents them for browsing.

## When to use
- You look for a free book or course on a specific programming language or topic to learn from directly.
- You browse multiple free references on one topic before choosing which text to work through.

## When to avoid
- You need one sequenced curriculum path; this is a categorized index, so you must choose and order resources yourself.
- You treat index inclusion as a single licence or quality guarantee; each linked work has its own terms and uneven depth.

## Installation and setup
Nothing to install: browse the hosted index, or clone the repository to search the lists locally:

```bash
git clone https://github.com/EbookFoundation/free-programming-books.git
cd free-programming-books
ls
```

## Configuration and usage
Start from the language/topic list you need, check each entry's format and source, then work through the chosen book/course as a study text rather than collecting links:

```text
languages/   books/courses for a specific programming language (e.g. Python)
topics/      cross-language topics, cheat sheets, interactive tutorials
entry check  author/source, format, and licence at the linked work itself
```

Pair the index with a personal sequence (one main text first, reference second) or the breadth becomes procrastination material.

## Limitations and trade-offs
- Breadth of free, categorized resources, traded against uneven quality, duplication, and per-resource licence variation.
- Link rot and site changes are inherent to a large index of external works; verify availability at the source.
- No curation into a single path, exercises, or feedback: it finds resources, it does not teach you by itself.

## Security and trust
- Index presence is not a redistribution licence: verify each linked work's licence and download safety at its source before using or sharing it.
- Download books/code only from the linked legitimate source pages, and scan any executable downloads before running them.
- Prefer the upstream/author source over mirrors when the same title appears multiple times in the lists.

## Version notes
- No numbered latest_stable release is recorded; the hosted index/repository lists are the living reference.
- Licence terms are per linked resource and were not pinned as one expression in this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official EbookFoundation/free-programming-books repository lists | github.com | 2026-12-11 |
| `ev-002` | Ebook Foundation free programming books index site | ebookfoundation.github.io | 2026-12-11 |

**Unknowns:** Per-resource licence, quality, and availability vary and were not pinned resource-by-resource for this record on 2026-12-11; confirm at each linked source. List organization and entries change continuously; cite the date/commit consulted if you rely on a specific listing.
