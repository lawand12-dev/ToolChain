---
schema_version: "2.0.0"
id: "tech:readme"
record_revision: 2
kind: "developer_tool"
name: "ReadMe (docs platform)"
aliases: ["ReadMe", "readme.com"]
summary: "Hosted documentation and API reference platform for publishing developer docs with interactive API explorers, changelogs, and custom domains."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "documentation", "api-first", "full-text-search"]
maintainer:
  name: "ReadMe"
  type: "company"
  url: "https://readme.com/"
external_ids: {}
links:
  official_site: "https://readme.com/"
  documentation: "https://docs.readme.com/"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted SaaS plans including a free tier; exact current pricing was not pinned here."
  status: "unknown"
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: Free for everyone; $0/month. Includes 1 project, 1 published version, 7 days of documentation metrics, and 1 admin.
    - name: Pro
      price_usd_month: 250
      summary: $250/month, billed annually. Includes 1 project, unlimited published versions, 5 admins ($20/additional admin), and all Starter features.
    - name: Enterprise
      price_usd_month: null
      summary: Contact Us; annual billing only. Unlimited seats, multiple combined projects, and all Pro features.
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted developer-documentation platform; content is authored in ReadMe rather than generated from a repository by default."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want hosted API reference docs with an interactive explorer and changelog without running a static site pipeline.", evidence_ids: ["ev-002"]}
    - {statement: "You need a polished, maintained documentation site on a custom domain with search built in.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require docs-as-code in Git with local builds; Docusaurus or VitePress keep content in your repository.", evidence_ids: ["ev-002"]}
    - {statement: "You need fully self-hosted documentation infrastructure; a SaaS platform cannot satisfy that constraint.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Zero-operations hosted API docs with interactive examples, traded against SaaS lock-in and content living outside your repository.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", conditions: "Both publish developer documentation sites; Docusaurus generates a static site from your repo, ReadMe hosts an interactive SaaS platform.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vitepress", relation: "alternative_to", conditions: "Both serve documentation with search; VitePress is a repo-built static generator, ReadMe is a hosted platform with API explorer tooling.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gitbook", relation: "alternative_to", conditions: "GitBook and ReadMe both host documentation and API references; GitBook focuses on collaborative docs while ReadMe adds interactive API explorer tooling.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "ReadMe hosts your documentation content; review plan data handling and sync credentials, and keep API keys out of published examples."
evidence:
  - {id: "ev-001", claim: "The official ReadMe site describes a hosted documentation and API reference platform for developer-facing docs.", source_url: "https://readme.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ReadMe documentation covers documentation authoring, API references, and the rdme sync tooling.", source_url: "https://docs.readme.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official ReadMe pricing page lists plans for its hosted documentation and API-reference platform."
    source_url: "https://readme.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://docs.readme.com/main/changelog). ReadMe platform changelog lists feature entries only (''Git Sync'', ''Long AI Agent chats... now compact automaticall…'
    source_url: https://docs.readme.com/main/changelog
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary SaaS platform; no public repository is linked here."
spec:
  interface: "browser"
  install_methods: ["managed_service"]
  primary_workflows: ["api_reference_publishing", "documentation_site_publishing", "changelog_publishing", "interactive_api_exploration"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# ReadMe (docs platform)

## Overview
ReadMe is a hosted platform for developer documentation and API references. It combines a documentation editor, interactive API explorers built from OpenAPI definitions, changelogs, and full-text search on a custom domain, with optional Git/sync tooling (`rdme`). It suits product teams who want maintained, interactive docs without operating a static-site pipeline, at the cost of SaaS content hosting.

## When to use
- You want hosted API reference docs with an interactive explorer and changelog without running a static site pipeline.
- You need a polished, maintained documentation site on a custom domain with search built in.

## When to avoid
- You require docs-as-code in Git with local builds; Docusaurus or VitePress keep content in your repository.
- You need fully self-hosted documentation infrastructure; a SaaS platform cannot satisfy that constraint.

## Installation and setup
Create a ReadMe project, then optionally sync source files with the rdme CLI:
```bash
npm install -g rdme
rdme --help | head -10
```

## Configuration and usage
Point rdme at your OpenAPI definition and docs folder in CI, keeping tokens in CI secrets:
```bash
READMEE_API_KEY=*** rdme openapi ./openapi.yaml
```

## Limitations and trade-offs
- Hosted platform lock-in: content and rendering live in ReadMe, unlike repository-built static sites.
- Interactive API explorers can expose credential patterns if examples embed real keys.
- SaaS pricing scales with usage and seats versus free static generators.

## Security and trust
- Never publish real API keys in examples or explorers; use sandbox credentials.
- Treat sync tokens as production secrets and scope them to the docs project.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary platform; check readme.com for current plans.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official ReadMe site describes a hosted documentation and API reference platform for d | readme.com | 2026-12-11 |
| `ev-002` | Official ReadMe documentation covers documentation authoring, API references, and the rdme | docs.readme.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary SaaS platform; no public repository is linked here.
