---
schema_version: "2.0.0"
id: "tech:mintlify"
record_revision: 3
kind: "cloud_service"
name: "Mintlify"
aliases: []
summary: "AI documentation platform that hosts docs from Git (Markdown/MDX) with search, custom domains, an MCP server, and AI assistant/writing agents, on Free/Pro/Enterprise plans."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "documentation", "api-first", "mcp", "markdown", "y-combinator"]
maintainer:
  name: "Mintlify"
  type: "company"
  url: "https://www.mintlify.com"
links:
  official_site: "https://www.mintlify.com"
  documentation: "https://www.mintlify.com/docs"
  repository: null
  changelog: null
  pricing: "https://www.mintlify.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0 (5 editors), Pro $450/mo billed annually ($540/mo monthly) with 10,000 AI credits/mo, Enterprise custom. AI overages $0.01/credit."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/mo for individuals/small teams; 5 editors, custom domain, web editor, MCP server, API playground."
    - name: "Pro"
      price_usd_month: 450
      summary: "$450/mo billed annually ($540/mo monthly); unlimited editors, Agent/Assistant/Autopilot, 10,000 credits/mo included."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom; SSO/SCIM/RBAC, automations, performance SLA, advanced security/legal, migration and support."
platforms: ["cloud", "browser", "linux", "macos", "windows"]
languages: ["Markdown", "MDX"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; docs content stays in Git as Markdown/MDX so it can be taken elsewhere."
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
    - statement: "You want hosted documentation with search, custom domain, Git sync, and agent/AI features without assembling a site generator and hosting yourself."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want docs readable by agents (MCP server, llms.txt) plus analytics and preview deployments on Pro."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted docs stack on the Free/Pro plans (self-hosting is listed as Enterprise-available only)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Managed hosting and AI tooling, traded against Pro pricing being steep for small teams and AI features consuming credits."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:gitbook"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Mintlify hosts documentation from Git with search, an MCP server and AI writing agents, while GitBook hosts collaborative documentation with Git sync and custom domains."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:docusaurus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Mintlify hosts AI documentation from Git Markdown/MDX, while Docusaurus is a self-hosted static documentation site generator."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:readme"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are hosted documentation platforms; Mintlify centers on Git-synced MDX while ReadMe centers on API reference hubs."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_repository_access", "account_credentials", "outbound_https"]
  trust_notes: "Content lives in your Git repo as Markdown/MDX; Enterprise adds OAuth SSO/JWT, audit logs, SCIM, and session IP allowlist. Private auth is included on every plan."
evidence:
  - id: "ev-001"
    claim: "Official site/pricing describe Mintlify as an AI documentation platform with Git sync, search, custom domain, MCP server, and API playground on every plan."
    source_url: "https://www.mintlify.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page (fetched live) lists Free $0, Pro $450/mo annual / $540/mo monthly, Enterprise contact-us; Pro includes 10,000 credits/mo."
    source_url: "https://www.mintlify.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator company page lists Mintlify as Winter 2022, Active, Developer Tools (verified 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/mintlify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Mintlify documentation covers publishing documentation sites from Git-hosted Markdown and MDX."
    source_url: "https://www.mintlify.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "MCP server", "Git sync"]
  auth_methods: ["account_login", "oauth2_sso", "jwt"]
  regions_summary: "EU hosting available on Enterprise"
  compliance_certifications: []
  sla_uptime: "Performance SLA on Enterprise"
  free_tier_limits: "5 editors, full platform basics, custom domain"
  data_portability: "Pages stored as Markdown/MDX in Git; you keep the files and Git history if you leave"
---

# Mintlify

## Overview
Mintlify is a hosted documentation platform: content lives in Git as Markdown/MDX and Mintlify provides hosting, search, custom domains, an API playground, and an MCP server on every plan. Pro adds unlimited editors, preview deployments, analytics, and AI features (Assistant, writing agent, Autopilot) billed in monthly credits.

## When to use
- You want hosted documentation with search, custom domain, Git sync, and agent/AI features without assembling a site generator and hosting yourself.
- You want docs readable by agents (MCP server, llms.txt) plus analytics and preview deployments on Pro.

## When to avoid
- You require a fully self-hosted docs stack on the Free/Pro plans (self-hosting is listed as Enterprise-available only).

## Installation and setup
Start free (14-day Pro trial, no credit card), connect your repository, and publish on your domain:

```bash
# Sign up at https://app.mintlify.com/signup — Free plan is $0/mo for up to 5 editors
```

## Configuration and usage
Write MDX in Git with custom React components/CSS/JS included on every plan. Pro includes 10,000 AI credits/mo (Assistant answer 25 credits, Autopilot update 250 credits, $0.01/credit overages); you can set a hard spending limit or turn off overages.

## Limitations and trade-offs
- Managed hosting and AI tooling, traded against Pro pricing ($450/mo annual) being steep for small teams and AI features consuming credits.
- Advanced security (SSO, SCIM, audit logs) and self-hosting are Enterprise-only/available.

## Security and trust
- Content lives in your Git repo as Markdown/MDX, so leaving Mintlify keeps your files and history.
- Every plan includes private authentication; Enterprise adds OAuth SSO/JWT, RBAC, SCIM, audit logs, and session IP allowlist.

## Version notes
- The hosted platform is `unversioned` here; no stable version is pinned in this entry. Prices above were verified live on the official pricing page (prior research figures $0/$150/$450 no longer match Pro).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AI docs platform, Git sync, MCP on every plan | mintlify.com/pricing | 2026-12-12 |
| `ev-002` | Free $0, Pro $450/mo annual ($540 monthly), Enterprise custom | mintlify.com/pricing | 2026-12-12 |
| `ev-003` | YC Winter 2022, Active (verified on YC page) | ycombinator.com/companies/mintlify | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here.
