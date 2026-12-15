---
schema_version: "2.0.0"
id: "tech:apostrophe"
record_revision: 2
kind: "framework"
name: "ApostropheCMS"
aliases: ["Apostrophe"]
summary: "Node.js content management system and framework building page trees, structured content pieces, widgets, media, and user management on Express and Vue."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["self-hosted", "javascript", "nodejs", "fullstack", "components", "extensible"]
maintainer: {name: "Apostrophe contributors", type: "community", url: "https://apostrophecms.com"}
external_ids: {context7_id: "/apostrophecms/apostrophe", npm_package: "apostrophe", purl: "pkg:npm/apostrophe", github_repo: "apostrophecms/apostrophe"}
links: {official_site: "https://apostrophecms.com", documentation: "https://apostrophecms.com/docs/", repository: "https://github.com/apostrophecms/apostrophe", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ApostropheCMS offers commercial hosting and support alongside the open project; exact terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "Vue"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.34.1"
  lts: null
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2024-03-12"}]
fit:
  use_when:
    - {statement: "You build developer-led Node.js websites needing a page tree, content pieces, widgets, media, and editorial users in one system.", evidence_ids: ["ev-002"]}
    - {statement: "You want server-rendered pages plus REST APIs from a modular Express-based CMS.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is PHP or .NET based; a CMS native to that ecosystem will integrate more naturally.", evidence_ids: ["ev-002"]}
    - {statement: "You need a purely headless API with no built-in page rendering or admin interface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Apostrophe unifies content modelling and rendering in Node.js, traded against learning its module and widget conventions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "ApostropheCMS applications run on Node.js with Express and a MongoDB-backed content store.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:strapi", relation: "alternative_to", status: "conditional", conditions: "Strapi is a headless API-first CMS; ApostropheCMS adds built-in page trees, rendering, and an editorial interface.", evidence_ids: ["ev-002"]}
  - target_id: tech:babel
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:paralleldrive-cuid2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:autoprefixer
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:cheerio
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:cookie-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:css-loader
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:cssnano
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:csv-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:dompurify
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:express-session
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:he
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_credentials"]
  trust_notes: "Apostrophe serves editorial users and content: enforce role permissions, keep npm dependencies patched, back up MongoDB and uploads, and serve over HTTPS."
evidence:
  - {id: "ev-001", claim: "ApostropheCMS source is published in the apostrophecms/apostrophe repository; no SPDX licence is claimed in this record because licence terms were not verified here.", source_url: "https://github.com/apostrophecms/apostrophe", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ApostropheCMS documentation covers modules, pages and page trees, pieces, widgets, templates, users and permissions, media, and REST APIs.", source_url: "https://apostrophecms.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apostrophecms/apostrophe release apostrophe@4.34.1 confirms version 4.34.1.", source_url: "https://github.com/apostrophecms/apostrophe/releases/tag/apostrophe%404.34.1", source_tier: "tier1_official_primary", version_scope: "4.34.1", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: ApostropheCMS core is MIT licensed open-source software free for personal and commercial projects per official repository; Pro extensions/licensing are separate paid offerings. (accessed 2026-12-12).", "source_url": "https://github.com/apostrophecms/apostrophe", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official apostrophecms/apostrophe releases page publishes the 4.x release history used for tracked majors.", source_url: "https://github.com/apostrophecms/apostrophe/releases", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official apostrophe package manifest lists @babel/core ^7.29.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official apostrophe package manifest lists @opentelemetry/api ^1.9.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official apostrophe package manifest lists @paralleldrive/cuid2 ^3.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official apostrophe package manifest lists ajv ^8.20.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official apostrophe package manifest lists autoprefixer ^10.5.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official apostrophe package manifest lists body-parser ^1.20.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official apostrophe package manifest lists cheerio ^1.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official apostrophe package manifest lists chokidar ^3.6.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official apostrophe package manifest lists cookie-parser ^1.4.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official apostrophe package manifest lists cors ^2.8.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official apostrophe package manifest lists css-loader ^5.2.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official apostrophe package manifest lists cssnano ^7.1.9 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official apostrophe package manifest lists csv-parse ^7.0.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official apostrophe package manifest lists dayjs ^1.11.23 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official apostrophe package manifest lists dompurify ^3.4.14 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official apostrophe package manifest lists express ^4.22.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official apostrophe package manifest lists express-session ^1.19.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official apostrophe package manifest lists fs-extra ^7.0.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official apostrophe package manifest lists glob ^13.0.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official apostrophe package manifest lists he ^1.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apostrophecms/apostrophe/apostrophe@4.34.1/packages/apostrophe/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official ApostropheCMS releases."
  - "Current ApostropheCMS licence and commercial support terms were not verified in this revision."
spec:
  domain: "cms"
  primary_languages: ["JavaScript"]
  rendering_or_execution_model: "Node.js Express request-response CMS with server-rendered pages, Vue admin/widgets, and REST APIs"
  install_command: "npm install apostrophe"
  routing_model: "page_tree_routing"
  deployment_targets: ["linux", "macos", "windows", "docker", "cloud"]
  built_in_capabilities: ["page_tree", "content_pieces", "widgets", "media_library", "users_permissions", "rest_api"]
---

# ApostropheCMS

## Overview
ApostropheCMS is a Node.js content management system and framework for building websites. Developers model content as modules, pieces, pages in a tree, and reusable widgets, while editors manage pages, media, and users through the built-in interface.

Rendering is server-side with Nunjucks-style templates and Vue-powered admin components, and content is also available through REST endpoints.

## When to use
- You build developer-led Node.js websites needing a page tree, content pieces, widgets, media, and editorial users in one system.
- You want server-rendered pages plus REST APIs from a modular Express-based CMS.

## When to avoid
- Your stack is PHP or .NET based; a CMS native to that ecosystem will integrate more naturally.
- You need a purely headless API with no built-in page rendering or admin interface.

## Installation and setup
```bash
npm install apostrophe
```

## Configuration and usage
Configure Apostrophe modules for pages and a clonable content piece type:

```javascript
module.exports = {
  modules: {
    "@apostrophecms/page": {},
    "@apostrophecms/piece-type": {},
    product: {
      extend: "@apostrophecms/piece-type",
      options: { label: "Product" },
    },
  },
};
```

## Limitations and trade-offs
- Node.js and MongoDB operations are yours when self-hosting, including backups and upgrades.
- The module and widget model is Apostrophe-specific and shapes content architecture.
- Licence terms in this record are unverified; confirm terms before commercial distribution.

## Security and trust
- Apostrophe serves editorial users and content: enforce role permissions, keep npm dependencies patched, back up MongoDB and uploads, and serve over HTTPS.
- Restrict admin accounts by role, audit custom widgets and modules as code, and patch npm dependencies.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- ApostropheCMS versions semantically on the 4.x line; pin a minor and test module upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | ApostropheCMS source is published in the apostrophecms/apostrophe repository; no SPDX licence is claimed in this record because licence terms were not verified here. | https://github.com/apostrophecms/apostrophe | 2026-12-11 |
| `ev-002` | Official ApostropheCMS documentation covers modules, pages and page trees, pieces, widgets, templates, users and permissions, media, and REST APIs. | https://apostrophecms.com/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official ApostropheCMS releases. Current ApostropheCMS licence and commercial support terms were not verified in this revision.
