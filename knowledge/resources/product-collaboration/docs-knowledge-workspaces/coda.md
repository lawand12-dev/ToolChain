---
schema_version: "2.1.0"
id: tech:coda
record_revision: 1
kind: cloud_service
name: Coda
aliases:
  - Coda Docs
  - coda.io
summary: Programmable doc-and-table workspace combining rich documents, relational spreadsheet formulas, Pack integrations, and a REST API billed per Doc Maker.
primary_category: product-collaboration
subcategory: docs-knowledge-workspaces
tags:
  - managed-saas
  - free-tier
  - api-first
  - documentation
  - workflows
maintainer:
  name: Coda
  type: company
  url: https://coda.io
external_ids: {}
links:
  official_site: https://coda.io
  documentation: https://coda.io/developers/apis/v1
  repository: null
  changelog: null
  pricing: https://coda.io/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Doc Maker pricing (Editors and Viewers are free); Free, Pro, Team/Business, and Enterprise tiers.
  status: verified
  billing_metric: per_seat
  pricing_traps:
    - sso_tax
    - seat_tier_cliff
  scale_cost_warning: Editors and Viewers are free, which keeps read-heavy org costs low, but SAML SSO, SCIM, and Audit APIs require Enterprise.
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Unlimited editors/viewers with document size caps and 7-day version history.
    - name: Pro
      price_usd_month: 15
      summary: Per Doc Maker monthly (discounted annually); unlimited doc size, 30-day history, custom branding.
    - name: Team
      price_usd_month: 33
      summary: Per Doc Maker monthly (discounted annually); Cross-doc sync, unlimited automations, doc locking.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; SAML SSO, SCIM provisioning, Audit API logs, enterprise governance.
platforms:
  - cloud
  - browser
  - ios
  - android
languages:
  - TypeScript
target_ecosystems:
  - polyglot
runtime_targets:
  - cloud-saas
manifest_file: none
software_status:
  state: active
  replaced_by: null
  note: Hosted SaaS workspace with REST v1 API and Packs SDK; community MCP servers wrap the REST API.
verification:
  status: verified
  last_verified_at: "2026-12-16"
  review_interval_days: 90
versions:
  scheme: rolling
  latest_stable: rolling
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: Teams want programmable docs with spreadsheet-grade relational formulas, buttons, and Pack automations while paying only for Doc Makers.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: Read-heavy organizations want free Editor and Viewer seats instead of paying per-user seats like Notion.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You require local-first offline Markdown files, self-hosting, or Git-versioned documentation.
      evidence_ids:
        - ev-001
    - statement: Your team requires an official first-party remote MCP server maintained directly by the vendor rather than REST API wrappers.
      evidence_ids:
        - ev-003
  tradeoffs:
    - statement: Stronger relational formula engine and Doc-Maker pricing model traded against heavier formula complexity, proprietary lock-in, and cloud-only operation.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:notion
    relation: alternative_to
    status: verified
    conditions: Choose Coda for spreadsheet-grade formulas and free Editor/Viewer seats (pay per Doc Maker); choose Notion for simpler wiki authoring and official remote MCP support.
    evidence_ids:
      - ev-001
      - ev-002
  - target_id: tech:obsidian
    relation: alternative_to
    status: verified
    conditions: Choose Coda for collaborative hosted app-like docs and tables; choose Obsidian for local-first plain Markdown vaults.
    evidence_ids:
      - ev-001
  - target_id: tech:affine
    relation: alternative_to
    status: verified
    conditions: Choose Coda for managed programmable tables and Packs; choose AFFiNE for open-source, self-hostable local-first docs and whiteboards.
    evidence_ids:
      - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - coda_api_token
    - outbound_https
  compliance_certifications:
    - soc2_type2
    - iso27001
    - gdpr_dpa
  ai_training_opt_out: unknown
  trust_notes: Scope Coda API tokens to specific docs/tables when possible; rotate bearer tokens regularly.
lock_in:
  level: high
  database_portable: false
  auth_portable: false
  storage_portable: false
  export_formats:
    - csv
    - pdf
    - json
  bulk_export_api: true
  self_service_export_without_support: true
  self_hostable: false
  self_host_complexity: not_applicable
  local_dev_parity: cloud_only
  notes: Tables export to CSV and REST API reads pages/rows, but Coda formulas, buttons, and Pack automations do not port outside Coda.
agent_access:
  mcp_server_id: null
  mcp_official: false
  mcp_transports: []
  cli_command: null
  cli_json_output: null
  api_style: rest
  openapi_spec_url: https://coda.io/apis/v1/openapi.yaml
  structured_errors: true
  auth_methods:
    - api_key
  granular_scopes: true
  agent_capabilities:
    - read
    - write
    - search
  webhooks: false
  sandbox_mode: false
  dry_run_supported: false
  idempotency_keys: false
  rate_limit_headers: true
  rate_limit_notes: REST v1 enforces per-token read/write rate limits; mutations are asynchronous and return request IDs.
  human_only_gaps:
    - Formula authoring debugging, workspace billing, and SSO configuration require browser UI.
human_fit:
  team_sizes:
    - startup_2_20
    - growth_20_200
    - enterprise_200_plus
  target_roles:
    - product_managers
    - non_technical_ops
    - engineers
  learning_curve: medium
  setup_time: hours
  workflow_style: highly_configurable
  admin_overhead: part_time
  migration_effort: high
  official_importers:
    - Notion
    - Confluence
    - Google Docs
    - CSV
  migration_notes: Official Notion and Confluence importers exist, while migrating complex Coda formulas out requires rebuilding logic elsewhere.
ecosystem_health:
  maintainer_bus_factor: foundation_or_org
  governance_model: commercial_saas
  release_cadence: monthly
  ownership_transfer_flag: false
operations:
  uptime_sla_percent: null
  status_page_url: https://status.coda.io
  trust_center_url: https://coda.io/trust
  sso_enterprise_gated: true
  compliance_certifications:
    - soc2_type2
    - iso27001
    - gdpr_dpa
  ai_training_opt_out: unknown
evidence:
  - id: ev-001
    claim: Official Coda site documents docs, relational tables, formulas, and Packs workflows.
    source_url: https://coda.io
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
  - id: ev-002
    claim: Official Coda pricing page documents Doc Maker pricing with free Editors and Viewers across Free, Pro, Team, and Enterprise tiers.
    source_url: https://coda.io/pricing
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
  - id: ev-003
    claim: Official Coda REST API v1 documentation exposes CRUD operations over docs, pages, tables, rows, and OpenAPI schema.
    source_url: https://coda.io/developers/apis/v1
    source_tier: tier1_official_primary
    version_scope: v1
    observed_at: "2026-12-16"
  - id: ev-004
    claim: Official Coda Trust page documents SOC 2 Type II, ISO 27001, GDPR, and enterprise SAML SSO governance.
    source_url: https://coda.io/trust
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
unknowns:
  - Default AI model training opt-out posture across non-Enterprise plans was not verified in this revision.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
  auth_methods:
    - api_key
  compliance_certifications:
    - SOC 2 Type II
    - ISO 27001
    - GDPR
  free_tier_limits: Unlimited editors/viewers with doc size limits and 7-day version history.
  data_portability: Self-service account export, CSV/PDF exports, and REST v1 API access; formulas do not port.
---

# Coda

## Overview
Coda is a hosted collaborative workspace that unifies documents, relational spreadsheet-like tables, formula logic, and Pack integrations. Unlike per-seat workspaces, Coda charges only for "Doc Makers" while keeping Editors and Viewers free.

## When to use
- Product and operations teams building interactive hubs, trackers, and internal apps inside docs with spreadsheet-grade formulas.
- Read-heavy organizations seeking lower per-seat costs via Coda's Doc Maker billing model.

## When to avoid
- Teams requiring offline local-first Markdown files, self-hosting, or Git-backed docs.
- Teams prioritizing an official first-party MCP server over REST API integrations.

## Installation and setup
Generate a scoped bearer token in Coda Account Settings and call the REST v1 API:

```bash
curl -sS https://coda.io/apis/v1/docs \
  -H "Authorization: Bearer $CODA_API_TOKEN"
```

## Configuration and usage
Reference Coda docs, pages, and tables by immutable IDs rather than display titles. Mutations via `coda.io/apis/v1` are asynchronous and return request IDs for polling completion.

## Limitations and trade-offs
- Proprietary formula and Pack architecture increases migration effort if you later leave Coda.
- SAML SSO, SCIM provisioning, and Audit API logs are gated to Enterprise plans.

## Security and trust
- Certified for SOC 2 Type II, ISO 27001, and GDPR (`https://coda.io/trust`).
- Restrict API tokens to the narrowest doc/read-only permissions needed for automation.

## Version notes
- Coda REST API is at v1 (`https://coda.io/developers/apis/v1`) with an official OpenAPI spec (`https://coda.io/apis/v1/openapi.yaml`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Docs, tables, formulas, Packs | Coda official site | 2026-12-16 |
| `ev-002` | Doc Maker pricing model | Coda pricing | 2026-12-16 |
| `ev-003` | REST API v1 & OpenAPI spec | Coda API docs | 2026-12-16 |
| `ev-004` | SOC 2 Type II & ISO 27001 | Coda trust page | 2026-12-16 |

**Unknowns:** AI data-training opt-out defaults on Free/Pro plans were not verified here.
