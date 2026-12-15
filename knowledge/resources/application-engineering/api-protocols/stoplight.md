---
schema_version: "2.0.0"
id: "tech:stoplight"
record_revision: 2
kind: "developer_tool"
name: "Stoplight Platform"
aliases: ["Stoplight"]
summary: "Hosted API design platform with a visual OpenAPI and JSON Schema editor, style-guide validation, mocking, live docs previews, and Git workflows."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["managed-saas", "api-first", "open-standard", "documentation"]
maintainer: {name: "Stoplight (SmartBear)", type: "company", url: "https://stoplight.io"}
links: {official_site: "https://stoplight.io/api-design", documentation: "https://docs.stoplight.io/", repository: null, changelog: null, pricing: "https://stoplight.io/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Stoplight offers a free start with Pro and Enterprise plans named on official pages; current tiers, prices, and limits were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free column in the official plan comparison (no workspace plan price); open-source tier per comparison table
    - name: Basic
      price_usd_month: 44
      summary: $44/month billed annually ($56/month billed monthly); $11 per additional user billed annually ($14 monthly); first 3 users free; design an API as an individual; OpenAPI visual designer, interactive docs, instant mock servers
    - name: Startup
      price_usd_month: 113
      summary: $113/month billed annually ($147/month billed monthly); $11 per additional user billed annually; first 8 users free; private projects, multi-branch support, custom domains and theming
    - name: Pro Team
      price_usd_month: 362
      summary: $362/month billed annually ($453/month billed monthly); $22 per additional user billed annually ($27 monthly); first 15 users free; up to 20 teams, shared style guides, workspace groups, remove Stoplight branding, self-hosted Git providers
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales to get a quote on pricing for an API program at scale
platforms: ["cloud", "browser"]
languages: ["OpenAPI", "JSON Schema"]
software_status:
  state: "active"
  replaced_by: null
  note: "Stoplight Platform is a continuously updated hosted service; features and plans change by product surface."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your API team wants a visual OpenAPI designer with validation, mocking, and docs previews in one hosted workspace.", evidence_ids: ["ev-002"]}
    - {statement: "You need API style guides enforced during design while specs live in Git-backed workflows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully self-hosted or offline API design tool with no hosted workspace.", evidence_ids: ["ev-002"]}
    - {statement: "You only need to lint spec files in CI and do not need a collaborative design platform.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Stoplight accelerates collaborative API design, traded against hosted SaaS lock-in and plan-gated governance features.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:spectral", relation: "works_with", status: "conditional", conditions: "Stoplight also maintains the open-source Spectral linter; Platform style guides bring similar validation into the hosted design workflow.", evidence_ids: ["ev-002"]}
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "Stoplight Platform designs and documents APIs using OpenAPI descriptions and JSON Schema.", evidence_ids: ["ev-002"]}
  - target_id: "tech:swagger"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Stoplight Platform designs OpenAPI descriptions that Swagger tooling can render and test."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_stoplight", "git_repository_access"]
  trust_notes: "Stoplight Platform is a hosted remote service: connect only the Git repositories and accounts you intend to share, use SSO and least-privilege tokens, and review sharing settings."
evidence:
  - {id: "ev-001", claim: "Stoplight presents its hosted Platform at stoplight.io under SmartBear with free start and Pro/Enterprise plans, so no SPDX license identifier is claimed here.", source_url: "https://stoplight.io/api-design", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Stoplight pages describe a visual OpenAPI and JSON Schema designer with style guides, mock servers, reusable components, live previews, and Git workflows.", source_url: "https://stoplight.io/api-design", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Stoplight pricing page describes the hosted Platform plans for API design and documentation."
    source_url: "https://stoplight.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://docs.stoplight.io/docs/whats-new/august-2025). Stoplight publishes monthly deployment notes (''August 2025 Deployments'', ''May 2025 Deployments'', ''No…'
    source_url: https://docs.stoplight.io/docs/whats-new/august-2025
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact plan tiers, prices, and feature limits were not verified in this revision; check official Stoplight pricing."
  - "Data residency, retention, and compliance certifications were not verified in this revision."
spec:
  interface: "browser"
  install_methods: ["browser_signup", "git_repository_connection"]
  primary_workflows: ["api_design", "api_documentation", "mocking", "style_guide_governance", "live_docs_preview"]
  config_files: ["openapi.yaml", "openapi.json"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# Stoplight Platform

## Overview
Stoplight Platform is a hosted API design platform from Stoplight (SmartBear). Its visual editor creates, prototypes, and shares OpenAPI descriptions and JSON Schemas, with style-guide validation, instant mock servers, reusable components, live documentation previews, and Git-integration workflows for collaboration.


## When to use
- Your API team wants a visual OpenAPI designer with validation, mocking, and docs previews in one hosted workspace.
- You need API style guides enforced during design while specs live in Git-backed workflows.

## When to avoid
- You require a fully self-hosted or offline API design tool with no hosted workspace.
- You only need to lint spec files in CI and do not need a collaborative design platform.

## Installation and setup
There is no local install: create a Stoplight workspace in the browser and connect a Git repository for your API artifacts.

```text
1. Sign up at stoplight.io, create a workspace, and connect a Git repository.
2. Create or import an OpenAPI document in the visual designer.
```

Open-source Stoplight tools such as Spectral are separate products and are installed locally.

## Configuration and usage
```yaml
openapi: 3.1.0
info: {title: Example API, version: "1.0.0"}
paths:
  /hello:
    get:
      operationId: getHello
      responses:
        "200":
          description: Greeting
          content:
            application/json:
              schema: {type: object, properties: {message: {type: string}}}
```
Apply a style guide in Stoplight so validation runs before mocks and docs are shared.

## Limitations and trade-offs
- Hosted SaaS lock-in: workspaces, previews, and governance live outside your own infrastructure.
- Some governance features are plan-gated, with Pro and Enterprise named on official pages.

## Security and trust
- Stoplight Platform is a hosted remote service: connect only the Git repositories and accounts you intend to share, use SSO and least-privilege tokens, and review sharing settings.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Stoplight Platform is continuously updated SaaS; pin your OpenAPI document versions with Git rather than platform releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Stoplight presents its hosted Platform at stoplight.io under SmartBear with free start and Pro/Enterprise plans, so no SPDX license identifier is claimed here. | https://stoplight.io/api-design | 2026-12-11 |
| `ev-002` | Official Stoplight pages describe a visual OpenAPI and JSON Schema designer with style guides, mock servers, reusable components, live previews, and Git workflows. | https://stoplight.io/api-design | 2026-12-11 |

**Unknowns:** Exact plan tiers, prices, and feature limits were not verified in this revision; check official Stoplight pricing. Data residency, retention, and compliance certifications were not verified in this revision.
