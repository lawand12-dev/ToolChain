---
schema_version: "2.1.0"
id: "tech:notion"
record_revision: 2
kind: "cloud_service"
name: "Notion"
aliases: ["Notion workspace"]
summary: "Hosted all-in-one workspace for docs, notes, wikis and project pages, with block-based pages, databases and a developer API for programmatic access."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "free-tier", "api-first", "documentation"]
maintainer: {name: "Notion", type: "company", url: "https://www.notion.com/"}
external_ids: {}
links: {official_site: "https://www.notion.com/", documentation: "https://developers.notion.com/", repository: null, changelog: null, pricing: "https://www.notion.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium hosted plans; Free ($0), Plus ($12/seat/mo), Business ($24/seat/mo with SAML SSO), Enterprise (custom)."
  status: "verified"
  billing_metric: "per_seat"
  pricing_traps:
    - "sso_tax"
    - "seat_tier_cliff"
  scale_cost_warning: "SAML SSO requires Business ($24/seat/mo); SCIM, audit logs, and DLP require Enterprise."
  evidence_ids: ["ev-001", "ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0 per seat/month: for individuals to organize personal projects and life; limited block storage, uploads up to 5 MB/file, 7-day page history, up to 10 external guests (comparison table)'
    - name: Plus
      price_usd_month: 12
      summary: '$12/seat/month billed monthly ($10/seat/month billed annually): for small teams/professionals; everything in Free plus limited storage, trial AI, basic/custom forms, basic/custom sites, Notion Calendar, databases'
    - name: Business
      price_usd_month: 24
      summary: '$24/seat/month billed monthly ($20/seat/month billed annually): for growing businesses; everything in Plus plus Notion Agent, custom agents, Notetaker, Enterprise Search (beta), SAML SSO, granular database permissions'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing/contact sales (visible card): for organizations needing scalability, control and security; SCIM, audit log, advanced security, DLP/SIEM connections, domain management. Embedded data differs — see note'
platforms: ["cloud", "browser", "macos", "windows", "ios", "android"]
languages: ["JavaScript", "TypeScript", "Python"]
target_ecosystems: ["polyglot"]
runtime_targets: ["cloud-saas"]
manifest_file: "none"
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling hosted workspace; this record covers the Notion product itself, distinct from the mcp:notion agent record."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "rolling"
  latest_stable: '3.8'
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "A team writes docs, notes and wikis in one hosted workspace and wants pages and databases accessible through an API.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need block-based pages plus database views (tables, boards, calendars) sharing one content model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting or offline-first local Markdown files as the source of truth.", evidence_ids: ["ev-001"]}
    - {statement: "Your docs workflow is Git-reviewed Markdown in a repository rather than a hosted workspace.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Fast collaborative authoring and a typed API traded against a proprietary block and database model hosted by Notion.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "mcp:notion", relation: "controlled_by_mcp", status: "verified", conditions: "Official Notion MCP server (mcp:notion) exposes Notion workspace search, page reads, and Markdown edits to agents.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:confluence", relation: "alternative_to", status: "conditional", conditions: "Both are hosted team wiki and documentation workspaces; Notion emphasises docs plus databases in one model.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:obsidian", relation: "alternative_to", status: "verified", conditions: "Choose Notion for real-time team collaboration, databases, and official remote MCP; choose Obsidian for local-first plain Markdown vaults.", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:coda", relation: "alternative_to", status: "verified", conditions: "Choose Notion for simpler team wikis and official MCP; choose Coda for spreadsheet-grade formulas and Doc Maker pricing.", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:affine", relation: "alternative_to", status: "verified", conditions: "Choose Notion for turnkey SaaS collaboration and official MCP; choose AFFiNE for open-source local-first self-hosting.", evidence_ids: ["ev-001", "ev-002"]}
lock_in:
  level: "medium"
  database_portable: false
  auth_portable: false
  storage_portable: false
  export_formats: ["markdown", "csv", "html", "pdf"]
  bulk_export_api: true
  self_service_export_without_support: true
  self_hostable: false
  self_host_complexity: "not_applicable"
  local_dev_parity: "cloud_only"
  notes: "Workspace exports to Markdown/CSV/HTML, but relational databases and block embeds do not transfer losslessly."
agent_access:
  mcp_server_id: "mcp:notion"
  mcp_official: true
  mcp_transports: ["streamable_http", "stdio"]
  cli_command: null
  cli_json_output: null
  api_style: "rest"
  openapi_spec_url: null
  structured_errors: true
  auth_methods: ["oauth2_pkce", "api_key"]
  granular_scopes: true
  agent_capabilities: ["read", "write", "search", "webhook_trigger"]
  webhooks: true
  sandbox_mode: false
  dry_run_supported: false
  idempotency_keys: false
  rate_limit_headers: true
  rate_limit_notes: "Notion REST API averages ~3 requests/second per integration; heavy parallel agent sweeps must throttle on Retry-After."
  human_only_gaps:
    - "Sharing pages with internal integrations, billing changes, and SAML/SCIM setup require browser workspace admin."
human_fit:
  team_sizes: ["solo", "startup_2_20", "growth_20_200", "enterprise_200_plus"]
  target_roles: ["engineers", "product_managers", "designers", "gtm_sales", "non_technical_ops"]
  learning_curve: "low"
  setup_time: "minutes"
  workflow_style: "balanced"
  admin_overhead: "part_time"
  migration_effort: "moderate"
  official_importers: ["Confluence", "Markdown", "CSV", "Google Docs", "Trello"]
  migration_notes: "Fast team adoption and broad importers; large workspaces require periodic information-architecture cleanup."
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["notion_oauth_or_token", "outbound_https"]
  trust_notes: "Share only the pages each integration needs, use least-privilege tokens or OAuth, and never commit Notion tokens."
evidence:
  - {id: "ev-001", claim: "Official Notion developer documentation covers the API for pages, databases and blocks with token and OAuth authentication.", source_url: "https://developers.notion.com/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Notion site describes the all-in-one workspace for docs, notes, projects and knowledge organisation.", source_url: "https://www.notion.com/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:notion: pricing.tiers (source: https://www.notion.com/pricing).'
    source_url: https://www.notion.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:notion: versions.latest_stable (source: https://www.notion.com/releases/2026-10-13).'
    source_url: https://www.notion.com/releases/2026-10-13
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Distinct from mcp:notion: that record is the agent/MCP server for Notion; this record (tech:notion) is the hosted Notion workspace product."
  - "Latest stable release is not pinned for this rolling hosted service (null), and exact plan pricing was not pinned in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API"]
  auth_methods: ["oauth2", "bearer_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Workspace content is exportable, but the proprietary block and database model does not map losslessly to plain files."
---

# Notion

## Overview
Notion is a hosted workspace for documentation, notes, wikis and project pages. Content is built from blocks inside pages, and databases organise structured entries with table, board and calendar views. A developer API exposes pages, databases and blocks programmatically, authenticated by OAuth or integration tokens, so docs can be read and written by tools as well as people.

## When to use
- A team writes docs, notes and wikis in one hosted workspace and wants pages and databases accessible through an API.
- You need block-based pages plus database views (tables, boards, calendars) sharing one content model.

## When to avoid
- You require self-hosting or offline-first local Markdown files as the source of truth.
- Your docs workflow is Git-reviewed Markdown in a repository rather than a hosted workspace.

## Installation and setup
Notion is hosted; there is nothing to self-install. Create a workspace account, then create an internal integration in Notion settings to obtain an API token, and share the target pages with that integration:

```bash
# 1. Create an integration at notion.com (Settings > Integrations) and copy its token
# 2. In each target page/database, use Share > invite the integration
export NOTION_TOKEN="ntn_replace_with_your_token"
```

## Configuration and usage
Read the authenticated user/workspace info from the REST API:

```javascript
const res = await fetch("https://api.notion.com/v1/users/me", {
  headers: {
    Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
    "Notion-Version": "2022-06-28",
  },
});
const data = await res.json();
console.log(data.bot?.workspace_name, data.name);
```

Pages and databases not shared with the integration return not-found errors by design.

## Limitations and trade-offs
- Fast collaborative authoring and a typed API traded against a proprietary block and database model hosted by Notion.
- Export does not perfectly preserve databases, linked views and synced blocks in plain files.
- API behaviour is versioned by the `Notion-Version` header; unpinned clients break silently on upgrades.

## Security and trust
- Share only the pages each integration needs; unshared pages are invisible to the API.
- Use least-privilege capabilities (read-only where possible) and rotate tokens on staff changes.
- Never commit `NOTION_TOKEN` or OAuth secrets to a repository or CI log.

## Version notes
- Notion is a rolling hosted service with no pinned latest_stable in this record (null per policy); pin the `Notion-Version` API header in code.
- This product record is distinct from the `mcp:notion` agent record, which covers the MCP server exposing Notion to agents.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Developer API for pages, databases, blocks | developers.notion.com | 2026-12-11 |
| `ev-002` | Official Notion workspace product site | notion.com | 2026-12-11 |

**Unknowns:** Distinct from mcp:notion: that record is the agent/MCP server for Notion; this record (tech:notion) is the hosted Notion workspace product. Latest stable release is not pinned for this rolling hosted service (null), and exact plan pricing was not pinned in this revision.
