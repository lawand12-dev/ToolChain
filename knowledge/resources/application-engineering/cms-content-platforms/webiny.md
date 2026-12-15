---
schema_version: "2.0.0"
id: "tech:webiny"
record_revision: 2
kind: "framework"
name: "Webiny"
aliases: ["Webiny CMS"]
summary: "Open-source self-hosted headless CMS platform built with TypeScript on serverless cloud infrastructure, offering APIs, multi-tenancy, and extensible admin apps."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "typescript", "api-first", "serverless", "fullstack"]
maintainer: {name: "Webiny", type: "company", url: "https://www.webiny.com"}
external_ids: {github_repo: "webiny/webiny"}
links: {official_site: "https://www.webiny.com", documentation: "https://www.webiny.com/docs", repository: "https://github.com/webiny/webiny", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Self-hosted open-source platform; confirm current edition licence, support terms, and cloud hosting costs before adopting."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Webiny evolves its serverless deployment model across majors; pin platform, Node, and cloud-infrastructure versions per project."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.1.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2017-09-29"
fit:
  use_when:
    - {statement: "You need a self-hosted, programmable headless CMS with an admin app, APIs, and multi-tenancy on your own cloud account.", evidence_ids: ["ev-002"]}
    - {statement: "Your TypeScript team wants to extend content models, admin UI, and backend logic in one serverless codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a zero-backend flat-file site or a purely managed SaaS CMS with no cloud deployment to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is PHP or your team cannot operate serverless cloud infrastructure and upgrades.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Webiny gives deep self-hosted control and extensibility, traded against operating serverless infrastructure, upgrades, and edition terms.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "conditional", conditions: "Webiny projects are TypeScript/Node.js applications deployed as serverless functions and services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:strapi", relation: "alternative_to", status: "conditional", conditions: "Strapi is a Node headless CMS commonly self-hosted on a server; Webiny targets serverless cloud deployment with a React admin app.", evidence_ids: ["ev-002"]}
  - target_id: "tech:keystone"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Node.js headless CMS platforms with generated APIs and an admin UI; Webiny targets serverless cloud deployment while Keystone is a schema-first GraphQL CMS with Prisma migrations."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["cloud_account_access", "network_listen"]
  trust_notes: "Webiny is server code plus cloud infrastructure: protect cloud credentials, restrict tenancy/admin access, keep dependencies patched, and treat custom admin extensions as trusted code."
evidence:
  - {id: "ev-001", claim: "Webiny presents itself at webiny.com as an open-source, self-hosted headless CMS platform for enterprise scale; exact edition licence terms were not pinned here.", source_url: "https://www.webiny.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Webiny documentation covers project creation, headless CMS APIs, admin app extension, deployment, and multi-tenancy.", source_url: "https://www.webiny.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official webiny/webiny release v1.1.0 confirms latest stable version 1.1.0.", source_url: "https://github.com/webiny/webiny/releases/tag/v1.1.0", source_tier: "tier1_official_primary", version_scope: "1.1.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official site presents Webiny as open source self-hosted or managed with full codebase visibility and no vendor lock-in; no license name or price in highlights. (accessed 2026-12-12).", "source_url": "https://www.webiny.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official webiny/webiny releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/webiny/webiny/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Keystone site describes Keystone as a Node.js headless CMS that generates a powerful GraphQL API and management UI from a described schema."
    source_url: "https://keystonejs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current Webiny edition licence terms were not pinned in this revision; check the webiny/webiny repository licence for your version."
  - "Exact latest stable Webiny version and deployment topology costs were not verified in this revision."
spec:
  domain: "headless_cms"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Serverless headless CMS APIs (GraphQL/REST) with a React admin application deployed to your cloud account"
  install_command: "npx create-webiny-project my-project"
  routing_model: "api_driven"
  deployment_targets: ["cloud", "linux"]
  built_in_capabilities: ["headless_api", "admin_app", "multi_tenancy", "file_management", "extensibility"]
  starter_cli: "create-webiny-project"
---

# Webiny

## Overview
Webiny is an open-source, self-hosted headless CMS platform.
Projects are TypeScript and Node.js applications with a React admin app.
Content is served through headless APIs to frontends you build separately.
Deployment targets serverless cloud infrastructure in your own account.
Multi-tenancy and extensibility points are core platform features.
It suits enterprise content platforms more than small blogs.

## When to use
- Headless CMS requirements with strict self-hosting and data control.
- Multi-tenant content products built and extended in TypeScript.
- Teams wanting a programmable admin app instead of a fixed vendor UI.
- Serverless-first estates already operating cloud functions at scale.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Simple blogs or docs sites where a flat-file CMS is lighter.
- Teams unwilling to operate cloud deployment, upgrades, and backups.
- Managed SaaS preferences with no infrastructure ownership.
- PHP-centric stacks where Grav or WordPress ecosystems already fit.

## Installation and setup
Create a Webiny project with the official scaffolding command:

```bash
npx create-webiny-project my-project
cd my-project
```

Follow the current Webiny documentation for install, deploy, and watch commands for the major you scaffold.
Pin Node.js and Webiny versions together in the project.

## Configuration and usage
A headless frontend typically fetches published content over the API.
Schematic GraphQL-style content query for a blog listing:

```graphql
query {
  listPosts(where: { status: "published" }) {
    data {
      slug
      title
      excerpt
    }
  }
}
```

Exact API field names depend on your content model and Webiny major.
Define models in the admin app or code, then generate queries from your schema.

## Limitations and trade-offs
- Self-hosting means operating cloud infrastructure, upgrades, and incidents.
- Edition licence and support terms must be confirmed for your version.
- Serverless deployment expertise is required for cost and cold-start tuning.
- Platform customisation depth can turn the CMS into a product to maintain.

## Security and trust
- Protect cloud credentials; Webiny deploy tooling acts with account privileges.
- Restrict admin and tenancy access with least-privilege roles.
- Patch npm dependencies and review custom server/admin extensions as trusted code.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Webiny majors evolve deployment and API surfaces significantly.
- Pin Webiny, Node.js, and infrastructure tooling versions per project.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Test upgrades in a staging tenant before production content migrations.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Webiny is an open-source self-hosted headless CMS at webiny.com; licence not pinned here. | https://www.webiny.com | 2026-12-11 |
| `ev-002` | Webiny docs cover APIs, admin app, deployment, and multi-tenancy. | https://www.webiny.com/docs | 2026-12-11 |

**Unknowns:** Exact current Webiny edition licence terms were not pinned in this revision; check the webiny/webiny repository licence for your version. Exact latest stable Webiny version and deployment topology costs were not verified in this revision.
