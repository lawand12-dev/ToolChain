---
schema_version: "2.0.0"
id: tech:pagefind
record_revision: 2
kind: database_engine
name: "Pagefind"
summary: "Static search library that builds a small full-text index from HTML at build time and runs entirely in the visitor's browser."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "static-site", "open-source", "javascript"]
maintainer:
  name: "CloudCannon"
  type: company
  url: "https://pagefind.app"
external_ids:
  github_repo: CloudCannon/pagefind
links:
  official_site: "https://pagefind.app"
  documentation: "https://pagefind.app/docs/"
  repository: "https://github.com/CloudCannon/pagefind"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Pagefind is MIT-licensed open source; indexes are generated during your site build."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "Rust"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.6.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-07-01"
    - major: '1'
      status: current
      released_at: "2023-09-13"
fit:
  use_when:
    - {statement: "A static site needs full-text search with no server, database, or external search API.", evidence_ids: ["ev-002"]}
    - {statement: "You want search that works offline from generated files served with the site.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your corpus changes continuously or requires server-side ranking, personalization, or faceted queries over live data.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Indexes are built from static HTML, so dynamic or authenticated content needs a separate strategy.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:meilisearch, relation: alternative_to, status: conditional, conditions: "Meilisearch is a hosted/self-hosted search service, while Pagefind indexes static HTML for in-browser search.", evidence_ids: ["ev-002"]}
  - target_id: "tech:lunr"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pagefind and Lunr both provide client-side search without a server; Pagefind builds its index from static HTML while Lunr indexes JavaScript objects in the page."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:algolia"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pagefind is a build-time static-site search library while Algolia is a hosted search service; both are alternatives to self-hosted search for site search needs."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Pagefind runs client-side only; the risk surface is your build pipeline and npm supply chain, so pin versions in lockfiles."
lock_in:
  level: low
  notes: "Generated static indexes are plain site assets with no hosted lock-in."
evidence:
  - {id: ev-001, claim: "Pagefind GitHub repository publishes the static search library under the MIT License.", source_url: "https://github.com/CloudCannon/pagefind", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Pagefind documentation describes building a search index from HTML and querying it in the browser.", source_url: "https://pagefind.app/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Pagefind/pagefind release v1.6.0 confirms latest stable version 1.6.0.", source_url: "https://github.com/Pagefind/pagefind/releases/tag/v1.6.0", source_tier: "tier1_official_primary", version_scope: "1.6.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Pagefind/pagefind releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/Pagefind/pagefind/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lunr site describes Lunr as enabling a great search experience without the need for external server-side search."
    source_url: "https://lunrjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Algolia site presents Algolia as an AI search and retrieval platform."
    source_url: "https://www.algolia.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Pagefind behavior with very large sites and non-HTML content sources was not verified in this record."
spec:
  data_model: "static_site_full_text_index"
  query_languages: ["JavaScript API"]
  acid_support: false
  deployment_modes: ["embedded"]
---

# Pagefind

## Overview
Pagefind is a static search engine that indexes HTML pages at build time into a compact, lazy-loaded index. Search runs entirely in the browser, making it suited to documentation and brochure sites.

## When to use
- A static site needs full-text search with no server, database, or external search API.
- You want search that works offline from generated files served with the site.

## When to avoid
- Your corpus changes continuously or requires server-side ranking, personalization, or faceted queries over live data.

## Installation and setup
```bash
npm install -D pagefind
```

## Configuration and usage
```bash
npx pagefind --site ./dist
```

## Limitations and trade-offs
- Indexes are built from static HTML, so dynamic or authenticated content needs a separate strategy.
- Search quality features are intentionally minimal compared with server-side search engines.

## Security and trust
- Pagefind runs client-side only; the risk surface is your build pipeline and npm supply chain, so pin versions in lockfiles.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Pagefind behavior with very large sites and non-HTML content sources was not verified in this record.
