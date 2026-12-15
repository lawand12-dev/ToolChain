---
schema_version: "2.0.0"
id: "tech:ghost"
record_revision: 2
kind: "cloud_service"
name: "Ghost"
aliases: []
summary: "Open-source publishing platform and headless CMS built on Node.js for blogs, newsletters, and membership content with built-in themes and APIs."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "api-first", "nodejs", "javascript"]
maintainer: {name: "Ghost", type: "company", url: "https://ghost.org"}
external_ids: {github_repo: "TryGhost/Ghost"}
links: {official_site: "https://ghost.org", documentation: "https://ghost.org/docs/", repository: "https://github.com/TryGhost/Ghost", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source self-hosted Ghost is MIT-licensed; hosted Ghost(Pro) plans are paid, with current tiers not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Starter
      price_usd_month: 18
      summary: $18 USD/month, billed yearly; for solo blogs and newsletters; includes 1,000 members.
    - name: Publisher
      price_usd_month: 29
      summary: $29 USD/month, billed yearly; for custom publications; includes 3 staff users and 1,000 members.
    - name: Business
      price_usd_month: 199
      summary: $199 USD/month, billed yearly; for teams scaling up; includes 15 staff users and 1,000 members.
    - name: Custom
      price_usd_month: null
      summary: Custom pricing; for more complex needs; unlimited staff users and members.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript"]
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
  latest_stable: "6.83.0"
  lts: null
  tracked_majors:
    - major: '5'
      status: unknown
      released_at: "2023-11-13"
    - major: '6'
      status: current
      released_at: "2025-08-04"
fit:
  use_when:
    - {statement: "You publish a blog, newsletter, or membership site and want themes, email, and payments built in.", evidence_ids: ["ev-002"]}
    - {statement: "You want headless Content/Admin APIs while Ghost renders pages from themes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need arbitrary structured content types beyond posts, pages, tags, and offers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs a generic headless CMS (Strapi/Contentful territory) rather than a publishing platform.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ghost is opinionated for publishing and newsletters, which simplifies creator sites but limits general content modeling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Ghost runs on Node.js and is installed and updated with the Ghost-CLI npm tooling or in containers.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mysql", relation: "requires", status: "verified", conditions: "Self-hosted Ghost stores content in MySQL or MariaDB in production.", evidence_ids: ["ev-002"]}
  - target_id: "tech:sqlite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ghost local install documentation uses SQLite3 for development mode; production installations use MySQL or MariaDB."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Ghost admin and email settings are high value: enforce MFA where available, use scoped API keys, and keep Ghost and Node patched."
evidence:
  - {id: "ev-001", claim: "Ghost is distributed under the MIT License in the TryGhost/Ghost repository on GitHub.", source_url: "https://github.com/TryGhost/Ghost/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ghost documentation covers installing Ghost, themes, the Content and Admin APIs, memberships, and newsletters.", source_url: "https://ghost.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TryGhost/Ghost release v6.83.0 confirms version 6.83.0 exists as a published GitHub release.", source_url: "https://github.com/TryGhost/Ghost/releases/tag/v6.83.0", source_tier: "tier1_official_primary", version_scope: "6.83.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TryGhost/Ghost releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/TryGhost/Ghost/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:ghost: pricing.tiers (source: https://ghost.org/pricing).'
    source_url: https://ghost.org/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Ghost local installation documentation states a local Ghost install runs in development mode using SQLite3."
    source_url: "https://ghost.org/docs/install/local"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Ghost releases."
  - "Ghost(Pro) hosted pricing and limits were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST (Content API)", "REST (Admin API)"]
  auth_methods: ["Session admin authentication", "JWT for Admin API", "API keys for Content API"]
---

# Ghost

## Overview
Ghost is an open-source publishing platform built on Node.js. It ships a modern admin editor, themes, newsletters, memberships and payments, and exposes Content and Admin APIs; the same codebase can be self-hosted or run as hosted Ghost(Pro).

## When to use
- Blogs, newsletters, docs-as-content, and paid membership publications.
- Creator sites that want email and subscriptions without extra plugins.

## When to avoid
- General-purpose structured content platforms with arbitrary schemas.
- Teams that need custom frontend rendering disconnected from Ghost themes.

## Installation and setup
Install Ghost-CLI and run a local install (production installs need a supported OS/user setup per Ghost docs):

```bash
npm install -g ghost-cli
mkdir my-ghost-blog && cd my-ghost-blog
ghost install local
```

## Configuration and usage
Fetch published posts from the Content API in Node (key from Ghost Admin settings):

```javascript
const key = process.env.GHOST_CONTENT_API_KEY;
const res = await fetch(
  `https://example.com/ghost/api/content/posts/?key=${key}&fields=title,slug,html&limit=5`,
);
const data = await res.json();
console.log(data.posts.map((p) => p.title));
```

## Limitations and trade-offs
- Ghost models publishing content, not arbitrary application data.
- Membership email deliverability depends on your mail setup when self-hosting.
- Theme and admin customization is Ghost-specific rather than generic headless.

## Security and trust
- Ghost admin and email settings are high value: enforce MFA where available, use scoped API keys, and keep Ghost and Node patched.
- Keep Content API keys scoped/public-safe and Admin API credentials server-only.
- Update Ghost promptly in production and back up the MySQL database and content files.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ghost releases major versions with migration tooling (`ghost update`); test upgrades in staging, especially theme and member data.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ghost is distributed under the MIT License in the TryGhost/Ghost repository on GitHub. | https://github.com/TryGhost/Ghost/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Ghost documentation covers installing Ghost, themes, the Content and Admin APIs, memberships, and newsletters. | https://ghost.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Ghost releases. Ghost(Pro) hosted pricing and limits were not verified in this revision.
