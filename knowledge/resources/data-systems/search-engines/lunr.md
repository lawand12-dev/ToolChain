---
schema_version: "2.0.0"
id: tech:lunr
record_revision: 2
kind: library
name: "Lunr.js"
summary: "Client-side JavaScript full-text search library that builds an in-memory inverted index for fast offline queries in the browser."
primary_category: data-systems
subcategory: search-engines
tags: ["javascript", "full-text-search", "embedded", "open-source"]
maintainer:
  name: "Lunr.js contributors"
  type: community
  url: "https://lunrjs.com"
external_ids:
  github_repo: lunrjs/lunr.js
links:
  official_site: "https://lunrjs.com"
  documentation: "https://lunrjs.com/docs/"
  repository: "https://github.com/lunrjs/lunr.js"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Lunr.js is MIT-licensed open source and runs entirely in the client."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript"]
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
  latest_stable: "2.3.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2013-03-04"
    - major: '1'
      status: unknown
      released_at: "2017-02-21"
    - major: '2'
      status: current
      released_at: "2017-04-09"
fit:
  use_when:
    - {statement: "A static site or documentation set needs client-side full-text search without a server.", evidence_ids: ["ev-002"]}
    - {statement: "Search must work offline over a bounded document set shipped with the page.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your corpus is large or centrally updated and must be queried server-side at scale.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The whole index lives in memory and ships to the client; large corpora blow up bundle size and page load time.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:pagefind, relation: alternative_to, status: conditional, conditions: "Both provide static-site search; Lunr builds an in-memory JS index at runtime while Pagefind prerenders indexes.", evidence_ids: ["ev-002"]}
  - {target_id: tech:algolia, relation: alternative_to, status: conditional, conditions: "Both offer full-text search; Lunr.js is embedded client-side while Algolia is a hosted service.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lunr runs server-side under Node.js as well as in the browser per the official site."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Lunr executes in the browser with page privileges; treat indexed content as public because the index ships to clients."
lock_in:
  level: low
  notes: "Plain JavaScript library with serializable indexes; migration needs only reindexing your content."
evidence:
  - {id: ev-001, claim: "Lunr.js GitHub repository publishes the client-side search library under the MIT License.", source_url: "https://github.com/lunrjs/lunr.js", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Lunr.js documentation describes building indexes and querying fields from JavaScript.", source_url: "https://lunrjs.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official olivernn/lunr.js release v2.3.9 confirms latest stable version 2.3.9 (canonical repo linked from lunrjs.com).", source_url: "https://github.com/olivernn/lunr.js/releases/tag/v2.3.9", source_tier: "tier1_official_primary", version_scope: "2.3.9", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official olivernn/lunr.js releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/olivernn/lunr.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lunr.js site says Lunr has no external dependencies and works in your browser or on the server with node.js."
    source_url: "https://lunrjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Lunr.js release line and maintenance cadence were not verified in this record."
spec:
  package_ecosystem: "npm"
  package_name: "lunr"
  install_command: "npm install lunr"
  module_formats: ["umd", "cjs"]
  typescript_types: "definitely_typed"
---

# Lunr.js

## Overview
Lunr.js is a small JavaScript library that indexes documents client-side and answers full-text queries entirely in the browser. It builds an inverted index with stemming and BM25 ranking, making it suited to documentation and static-site search.

## When to use
- A static site or documentation set needs client-side full-text search without a server.
- Search must work offline over a bounded document set shipped with the page.

## When to avoid
- Your corpus is large or centrally updated and must be queried server-side at scale.

## Installation and setup
```bash
npm install lunr
```

## Configuration and usage
```javascript
import lunr from "lunr";

const index = lunr(function () {
  this.ref("id");
  this.field("title");
  this.field("body");
  this.add({ id: "1", title: "Keyboard guide", body: "Mechanical keyboards" });
});
console.log(index.search("keyboard"));
```

## Limitations and trade-offs
- The whole index lives in memory and ships to the client; large corpora blow up bundle size and page load time.
- Ranking uses BM25 with stemmers and tokenizers you configure; relevance tuning is entirely your responsibility.

## Security and trust
- Lunr executes in the browser with page privileges; treat indexed content as public because the index ships to clients.
- Review dependencies and pin versions in lockfiles; keep credentials out of source control.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Lunr.js release line and maintenance cadence were not verified in this record.
