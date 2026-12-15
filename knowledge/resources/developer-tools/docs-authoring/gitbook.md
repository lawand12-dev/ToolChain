---
schema_version: "2.0.0"
id: "tech:gitbook"
record_revision: 2
kind: "developer_tool"
name: "GitBook"
aliases: ["GitBook (hosted)"]
summary: "Hosted documentation platform for publishing collaborative docs, knowledge bases, and changelogs with Git sync, search, and custom domains."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "documentation", "full-text-search"]
maintainer:
  name: "GitBook"
  type: "company"
  url: "https://www.gitbook.com/"
external_ids: {}
links:
  official_site: "https://www.gitbook.com/"
  documentation: "https://docs.gitbook.com/"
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
    - name: Free
      price_usd_month: 0
      summary: For individuals; $0 per site/month. Includes 1 free user and unlimited page views.
    - name: Essential
      price_usd_month: 65
      summary: For public, branded docs sites; $65 per site/month billed annually, or $79 per site/month monthly, plus $12 per user/month annually or $15 per user/month monthly. Includes 2,000 AI credits per site/month.
    - name: Ultimate
      price_usd_month: 249
      summary: For centralized docs with AI; $249 per site/month billed annually, or $299 per site/month monthly, plus $12 per user/month annually or $15 per user/month monthly. Includes 10,000 AI credits per site/month.
    - name: Enterprise
      price_usd_month: null
      summary: For global teams scaling docs; custom pricing. Includes unlimited adaptive content and enterprise features.
platforms: ["browser"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Modern hosted GitBook platform; the legacy open-source GitBook 3 generator is discontinued and is not this product."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You want hosted, collaborative documentation publishing with search and a custom domain without running infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your team edits docs in a web UI while optionally syncing content with Git.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need docs-as-code only, built locally from your repository; Docusaurus or VitePress keep that model.", evidence_ids: ["ev-002"]}
    - {statement: "You need self-hosted open-source publishing; Wiki.js or BookStack run on your infrastructure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polished hosted collaborative publishing with Git sync, traded against SaaS hosting and distinction from the discontinued legacy generator.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", conditions: "Both publish documentation sites; Docusaurus is a free repo-built static generator, GitBook is a hosted collaborative platform.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vitepress", relation: "alternative_to", conditions: "Both serve searchable docs; VitePress builds static pages from your repo, GitBook hosts collaborative editing and publishing.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:hugo", relation: "alternative_to", conditions: "Hugo builds static documentation sites from a repository, unlike GitBook's hosted collaborative publishing.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "GitBook hosts your content; control workspace membership carefully and review Git-sync credentials as production secrets."
evidence:
  - {id: "ev-001", claim: "The official GitBook site describes GitBook as a documentation platform for publishing product and knowledge-base content.", source_url: "https://www.gitbook.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GitBook documentation covers spaces, publishing, Git sync, and site customisation.", source_url: "https://docs.gitbook.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The official GitBook site describes its hosted documentation platform offered under proprietary SaaS terms rather than an SPDX licence."
    source_url: "https://www.gitbook.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:gitbook: pricing.tiers (source: https://www.gitbook.com/pricing).'
    source_url: https://www.gitbook.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://gitbook.com/docs/changelog). GitBook product changelog entries are dated features: ''September 2, 2026 — New! Full site support with Git Sync'', impr…'
    source_url: https://gitbook.com/docs/changelog
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary SaaS platform; no public repository is linked here for the current hosted product."
spec:
  interface: "browser"
  install_methods: ["managed_service"]
  primary_workflows: ["documentation_publishing", "collaborative_editing", "knowledge_base_publishing", "git_synced_docs"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# GitBook

## Overview
GitBook is a hosted documentation platform for publishing product documentation, knowledge bases, and changelogs. Teams collaborate in a web editor, publish searchable sites on custom domains, and optionally sync content with Git. The current product is proprietary SaaS, distinct from the discontinued legacy open-source GitBook 3 static generator that older tutorials describe.

## When to use
- You want hosted, collaborative documentation publishing with search and a custom domain without running infrastructure.
- Your team edits docs in a web UI while optionally syncing content with Git.

## When to avoid
- You need docs-as-code only, built locally from your repository; Docusaurus or VitePress keep that model.
- You need self-hosted open-source publishing; Wiki.js or BookStack run on your infrastructure.

## Installation and setup
Create a GitBook workspace, author a space, and publish, or connect Git sync:
```bash
# Create a workspace at gitbook.com, add a Space, then Publish;
# for Git sync, connect your docs repository in Space settings
```

## Configuration and usage
Publishing and Git-sync settings live in the workspace; verify the connected branch before enabling auto-publish:
```bash
# Space settings > Git Sync: confirm branch and pull-request flow before enabling
```

## Limitations and trade-offs
- Hosted SaaS scope: rendering and collaboration live in GitBook, not a local static build.
- Legacy GitBook 3 documentation still circulates online and does not describe the current platform.
- SaaS pricing scales with seats and sites versus free static generators.

## Security and trust
- Restrict workspace membership and review published spaces for internal content exposure.
- Git-sync tokens are production credentials; scope and rotate them like CI secrets.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary platform; check gitbook.com for current plans. Do not confuse it with discontinued GitBook 3.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official GitBook site describes GitBook as a documentation platform for publishing pro | www.gitbook.com | 2026-12-11 |
| `ev-002` | Official GitBook documentation covers spaces, publishing, Git sync, and site customisation | docs.gitbook.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary SaaS platform; no public repository is linked here for the current hosted product.
