---
schema_version: "2.0.0"
id: tech:flexsearch
record_revision: 1
kind: library
name: "FlexSearch"
aliases: []
summary: "Lightweight JavaScript full-text search library building fast in-memory inverted indexes for browser and Node.js applications."
primary_category: data-systems
subcategory: search-engines
tags: ["javascript", "full-text-search", "embedded", "open-source"]
maintainer:
  name: "FlexSearch contributors"
  type: community
  url: "https://github.com/nextapps-de/flexsearch"
external_ids:
  github_repo: nextapps-de/flexsearch
links:
  official_site: null
  documentation: "https://github.com/nextapps-de/flexsearch/blob/master/README.md"
  repository: "https://github.com/nextapps-de/flexsearch"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "FlexSearch is Apache-2.0 open source and runs in-process in browser or Node.js."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.8.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-02-25"
fit:
  use_when:
    - {statement: "A browser or Node.js app needs fast in-memory full-text search over a bounded, already-loaded document set.", evidence_ids: ["ev-002"]}
    - {statement: "Search must stay local and offline with tokenization, stemming, and field-weighted scoring configured in code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your corpus is large, centrally updated, or must be searched server-side with distributed ranking and facets.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The index lives in process memory and ships with the app, so corpus size directly grows memory use and bundle size.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:lunr, relation: alternative_to, status: conditional, conditions: "Both are in-process JavaScript search libraries; FlexSearch emphasizes speed and worker support while Lunr uses a simpler API.", evidence_ids: ["ev-002"]}
  - {target_id: tech:pagefind, relation: alternative_to, status: conditional, conditions: "Both serve static-site search; FlexSearch builds the index in JavaScript at runtime while Pagefind prerenders chunked indexes at build time.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "FlexSearch runs with page privileges; treat indexed text as public because the index is built from data shipped to clients."
lock_in:
  level: low
  notes: "Apache-2.0 library with serializable indexes; switching libraries requires rebuilding the index from source documents."
evidence:
  - {id: ev-001, claim: "FlexSearch GitHub repository publishes the JavaScript search library under the Apache License 2.0.", source_url: "https://github.com/nextapps-de/flexsearch", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official FlexSearch documentation describes index creation, document fields, tokenizers, and search options.", source_url: "https://github.com/nextapps-de/flexsearch/blob/master/README.md", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms nextapps-de/flexsearch latest stable version 0.8.2 (accessed 2026-12-12).","source_url":"https://github.com/nextapps-de/flexsearch/releases/tag/0.8.2","source_tier":"tier2_registry_advisory","version_scope":"0.8.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flexsearch: versions.tracked_majors (source: https://registry.npmjs.org/flexsearch).'
    source_url: https://registry.npmjs.org/flexsearch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "FlexSearch worker, export, and import APIs should be confirmed against the pinned release at install time."
spec:
  package_ecosystem: "npm"
  package_name: "flexsearch"
  install_command: "npm install flexsearch"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# FlexSearch

## Overview
FlexSearch is a JavaScript library that builds an inverted index in memory and answers full-text queries with configurable tokenization, stemming, and field weighting. It runs in the browser or Node.js, including in web workers, with no search server involved.

## When to use
- A browser or Node.js app needs fast in-memory full-text search over a bounded, already-loaded document set.
- Search must stay local and offline with tokenization, stemming, and field-weighted scoring configured in code.

## When to avoid
- Your corpus is large, centrally updated, or must be searched server-side with distributed ranking and facets.

## Installation and setup
```bash
npm install flexsearch
```

## Configuration and usage
```javascript
import FlexSearch from "flexsearch";

const index = new FlexSearch.Document({
  document: { id: "id", store: ["title", "body"] },
  tokenize: "forward",
});
index.add({ id: 1, title: "Keyboard guide", body: "Mechanical keyboards" });
console.log(index.search("keyb", { enrich: true }));
```

## Limitations and trade-offs
- The index lives in process memory and ships with the app, so corpus size directly grows memory use and bundle size.
- Relevance tuning is entirely your configuration; stemmers and tokenizers decide recall more than defaults do.

## Security and trust
- FlexSearch runs with page privileges; treat indexed text as public because the index is built from data shipped to clients.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. FlexSearch worker, export, and import APIs should be confirmed against the pinned release at install time.
