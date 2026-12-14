---
schema_version: "2.0.0"
id: "tech:confluence"
record_revision: 1
kind: "developer_tool"
name: "Confluence"
aliases: ["Atlassian Confluence"]
summary: "Atlassian wiki and team documentation platform for publishing shared pages in spaces with permissions, search, and Cloud or Data Center deployment."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "documentation", "full-text-search", "auth"]
maintainer:
  name: "Atlassian"
  type: "company"
  url: "https://www.atlassian.com/software/confluence"
external_ids: {}
links:
  official_site: "https://www.atlassian.com/software/confluence"
  documentation: null
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Subscription per-user licensing for Cloud and Data Center; exact tiers were not pinned here."
  status: "unknown"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever for up to 10 users; includes up to 2 GB storage and Community Support.
    - name: Standard
      price_usd_month: 5.78
      summary: $5.78 per user per month; up to 250,000 users per site, 250 GB storage, and 100 automation steps per user per month.
    - name: Premium
      price_usd_month: 11.16
      summary: $11.16 per user per month; up to 250,000 users per site, unlimited storage, and 250 automation steps per user per month.
    - name: Enterprise
      price_usd_month: null
      summary: Annual subscriptions only; contact sales for pricing. Up to 250,000 users per site, up to 150 sites, and 500 automation steps per user per month.
platforms: ["browser", "linux", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Atlassian's enterprise wiki platform, offered as Atlassian Cloud SaaS or self-hosted Data Center; distinct from the mcp:atlassian-mcp agent record."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Your organisation already uses Atlassian tools and needs a permissioned team wiki with spaces, pages, and search.", evidence_ids: ["ev-002"]}
    - {statement: "You need centrally administered documentation with SSO and granular page permissions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want free, self-hosted wiki software you operate yourself; BookStack, DokuWiki, or MediaWiki avoid per-user SaaS licensing.", evidence_ids: ["ev-002"]}
    - {statement: "Your docs are versioned with code in Git; a static site generator preserves that workflow better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Enterprise permissions, search, and Atlassian integration, traded against per-user subscription cost and vendor lock-in of page content.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bookstack", relation: "alternative_to", conditions: "Both are team documentation wikis with permissions; BookStack is self-hosted and simpler, Confluence is Atlassian's enterprise SaaS/Data Center platform.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wikijs", relation: "alternative_to", conditions: "Both publish permissioned wiki spaces; Wiki.js is self-hosted open source, Confluence adds Atlassian Cloud administration and integrations.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "Confluence Cloud stores content in Atlassian's infrastructure under your admin controls; configure SSO, audit exports, and retention deliberately."
evidence:
  - {id: "ev-001", claim: "The official Atlassian Confluence page describes Confluence as a team wiki and documentation platform for shared content and collaboration.", source_url: "https://www.atlassian.com/software/confluence", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Atlassian support documentation covers Confluence spaces, pages, permissions, and Cloud administration.", source_url: "https://support.atlassian.com/confluence/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:confluence: license.spdx (source: https://www.atlassian.com/software/confluence).'
    source_url: https://www.atlassian.com/software/confluence
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:confluence: pricing.tiers (source: https://www.atlassian.com/software/confluence/pricing).'
    source_url: https://www.atlassian.com/software/confluence/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary platform; no public repository is linked here. This tech:confluence record is distinct from the mcp:atlassian-mcp agent record."
spec:
  interface: "browser"
  install_methods: ["installer", "managed_service"]
  primary_workflows: ["team_wiki_publishing", "documentation_publishing", "permissioned_spaces", "full_text_content_search"]
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Confluence

## Overview
Confluence is Atlassian's wiki and team documentation platform. Content lives in spaces and pages with fine-grained permissions, full-text search, templates, and tight integration with other Atlassian products. It is offered as Atlassian Cloud (managed SaaS) or Data Center (self-hosted), priced per user. It is a proprietary platform, distinct from the `mcp:atlassian-mcp` agent record that exposes Confluence to AI agents.

## When to use
- Your organisation already uses Atlassian tools and needs a permissioned team wiki with spaces, pages, and search.
- You need centrally administered documentation with SSO and granular page permissions.

## When to avoid
- You want free, self-hosted wiki software you operate yourself; BookStack, DokuWiki, or MediaWiki avoid per-user SaaS licensing.
- Your docs are versioned with code in Git; a static site generator preserves that workflow better.

## Installation and setup
Start Confluence via Atlassian Cloud signup, or install Data Center on your own servers:
```bash
# Cloud: create a site at atlassian.com/software/confluence
# Data Center: run the Confluence installer on your server, then open the setup wizard
```

## Configuration and usage
Spaces, permissions, and SSO are administered in the product; review space permissions before publishing sensitive pages:
```bash
# Admin console: Space settings > Permissions; verify SSO at id.atlassian.com
```

## Limitations and trade-offs
- Per-user subscription cost grows with organisation size versus self-hosted open-source wikis.
- Content portability out of Confluence is possible but page fidelity outside it is imperfect.
- Cloud deployment places documentation under vendor infrastructure and data-residency constraints.

## Security and trust
- Configure SSO/MFA and audit page permissions; Confluence often holds internal documentation.
- Review connected apps and API tokens; least-privilege applies to integrations as well as people.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary platform; check Atlassian for current Cloud and Data Center terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official Atlassian Confluence page describes Confluence as a team wiki and documentati | www.atlassian.com | 2026-12-11 |
| `ev-002` | Official Atlassian support documentation covers Confluence spaces, pages, permissions, and | support.atlassian.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary platform; no public repository is linked here. This tech:confluence record is distinct from the mcp:atlassian-mcp agent record.
