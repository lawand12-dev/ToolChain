---
schema_version: "2.1.0"
id: tech:linear
record_revision: 1
kind: cloud_service
name: Linear
aliases:
  - Linear App
  - linear.app
summary: Opinionated, high-speed issue tracking, cycles, and product roadmap workspace built for software teams with a GraphQL API and official remote MCP server.
primary_category: product-collaboration
subcategory: issue-project-tracking
tags:
  - managed-saas
  - free-tier
  - api-first
  - mcp
  - workflows
maintainer:
  name: Linear
  type: company
  url: https://linear.app
external_ids: {}
links:
  official_site: https://linear.app
  documentation: https://linear.app/docs
  repository: null
  changelog: https://linear.app/changelog
  pricing: https://linear.app/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Free up to 2 teams and 250 issues; Basic ($10/user/mo), Business ($16/user/mo), Enterprise (custom with SAML/SCIM).
  status: verified
  billing_metric: per_seat
  pricing_traps:
    - sso_tax
    - api_gated_by_tier
  scale_cost_warning: SAML SSO, SCIM, and 5x API rate limits require the custom Enterprise plan; Free plan caps active issues at 250.
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Unlimited members, 2 teams, 250 active issues cap, standard API and webhooks.
    - name: Basic
      price_usd_month: 10
      summary: $10/user/month billed annually; up to 5 teams, unlimited issues, file uploads, admin roles.
    - name: Business
      price_usd_month: 16
      summary: $16/user/month billed annually; unlimited teams, private teams/guests, Linear Insights, 2x API rate limits.
    - name: Enterprise
      price_usd_month: null
      summary: Custom annual pricing; SAML SSO, SCIM provisioning, HIPAA BAA, 5x API rate limits.
platforms:
  - cloud
  - browser
  - macos
  - windows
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
  note: Rolling SaaS workspace with desktop/web apps, GraphQL API, and hosted official MCP server at mcp.linear.app/mcp.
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
    - statement: Software teams want keyboard-first, opinionated issue tracking, cycles, and roadmaps with near-zero admin overhead.
      evidence_ids:
        - ev-001
    - statement: Coding agents need official Streamable HTTP MCP and OAuth 2.1 access (including a dedicated read-only endpoint) to triage and update issues.
      evidence_ids:
        - ev-003
  avoid_when:
    - statement: Enterprise compliance or PMO governance requires arbitrary custom issue schemas, multi-stage approval state machines, or self-hosted server deployment.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: Your team requires SAML SSO on a low-cost starter seat tier without upgrading to Enterprise pricing.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Fast opinionated UX and low admin overhead traded against narrower workflow customization than Jira and vendor-hosted lock-in.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: mcp:linear-mcp
    relation: controlled_by_mcp
    status: verified
    conditions: Official hosted Streamable HTTP MCP server at https://mcp.linear.app/mcp with OAuth 2.1 and optional /mcp/readonly endpoint.
    evidence_ids:
      - ev-003
  - target_id: tech:jira
    relation: alternative_to
    status: verified
    conditions: Choose Linear for fast startup/growth product teams with zero admin overhead; choose Jira for heavy enterprise workflow configurability and Atlassian suite governance.
    evidence_ids:
      - ev-001
      - ev-002
  - target_id: tech:notion
    relation: works_with
    status: verified
    conditions: Teams commonly pair Linear for engineering issue execution with Notion for long-form specs and company wikis.
    evidence_ids:
      - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - linear_oauth_or_api_key
    - outbound_https
  compliance_certifications:
    - soc2_type2
    - iso27001
    - hipaa_baa
    - gdpr_dpa
  ai_training_opt_out: default_off
  trust_notes: Prefer scoped OAuth 2.1 tokens or /mcp/readonly for coding agents; store API keys only in secret managers.
lock_in:
  level: medium
  database_portable: false
  auth_portable: false
  storage_portable: false
  export_formats:
    - csv
    - json
  bulk_export_api: true
  self_service_export_without_support: true
  self_hostable: false
  self_host_complexity: not_applicable
  local_dev_parity: cloud_only
  notes: Self-service CSV export and GraphQL API data extraction exist, but Linear is cloud-only with no self-hosted server.
agent_access:
  mcp_server_id: mcp:linear-mcp
  mcp_official: true
  mcp_transports:
    - streamable_http
  cli_command: null
  cli_json_output: null
  api_style: graphql
  openapi_spec_url: null
  structured_errors: true
  auth_methods:
    - oauth2_pkce
    - api_key
  granular_scopes: true
  agent_capabilities:
    - read
    - write
    - search
    - webhook_trigger
  webhooks: true
  sandbox_mode: false
  dry_run_supported: false
  idempotency_keys: false
  rate_limit_headers: true
  rate_limit_notes: Standard API rate limits on Free/Basic; 2x on Business and 5x on Enterprise.
  human_only_gaps:
    - Workspace billing, SAML/SCIM setup, and organization deletion require browser admin access.
human_fit:
  team_sizes:
    - solo
    - startup_2_20
    - growth_20_200
  target_roles:
    - engineers
    - product_managers
    - designers
  learning_curve: low
  setup_time: minutes
  workflow_style: opinionated
  admin_overhead: none
  migration_effort: moderate
  official_importers:
    - Jira
    - GitHub Issues
    - Asana
    - Shortcut
  migration_notes: Built-in Jira and GitHub Issues importers preserve issue history; teams migrating off Jira must simplify custom fields into Linear labels and statuses.
ecosystem_health:
  maintainer_bus_factor: foundation_or_org
  governance_model: commercial_saas
  release_cadence: weekly
  ownership_transfer_flag: false
operations:
  uptime_sla_percent: null
  status_page_url: https://linearstatus.com
  trust_center_url: https://linear.app/security
  sso_enterprise_gated: true
  compliance_certifications:
    - soc2_type2
    - iso27001
    - hipaa_baa
    - gdpr_dpa
  ai_training_opt_out: default_off
evidence:
  - id: ev-001
    claim: Official Linear documentation describes issue tracking, cycles, projects, roadmaps, and importers.
    source_url: https://linear.app/docs
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
  - id: ev-002
    claim: Official Linear pricing lists Free ($0, 250 issues), Basic ($10/user/mo), Business ($16/user/mo, 2x API limits), and Enterprise (SAML/SCIM, 5x API limits).
    source_url: https://linear.app/pricing
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
  - id: ev-003
    claim: Official Linear MCP docs document the hosted Streamable HTTP server at mcp.linear.app/mcp with OAuth 2.1 and /mcp/readonly support.
    source_url: https://linear.app/docs/mcp
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
  - id: ev-004
    claim: Official Linear security page documents SOC 2 Type II, ISO 27001, GDPR, and Enterprise HIPAA compliance.
    source_url: https://linear.app/security
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
unknowns:
  - Public numeric uptime SLA percentage on Enterprise contracts is not published on the public pricing page.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - GraphQL
    - MCP
  auth_methods:
    - oauth2
    - api_key
  compliance_certifications:
    - SOC 2 Type II
    - ISO 27001
    - GDPR
    - HIPAA (Enterprise)
  free_tier_limits: Up to 2 teams and 250 active issues.
  data_portability: Self-service CSV export in settings and full GraphQL API read access.
---

# Linear

## Overview
Linear is an opinionated, keyboard-first issue tracker and product roadmap workspace built for software engineering and product teams. It combines fast desktop/web clients, structured cycles and projects, a typed GraphQL API, and an official hosted MCP server (`https://mcp.linear.app/mcp`).

## When to use
- Engineering and product teams (2–200 people) wanting fast, low-overhead issue tracking without hiring a dedicated tool administrator.
- AI-assisted workflows where coding agents read and update issues via Linear's official OAuth 2.1 MCP server or `/mcp/readonly` endpoint.

## When to avoid
- Regulated or multi-department enterprises requiring deep custom field schemas, complex multi-stage approval workflows, or on-premise hosting.
- Teams needing SAML SSO on budget tiers without Enterprise contracts.

## Installation and setup
Linear is a hosted SaaS product with native desktop apps and a remote MCP endpoint:

```bash
# Connect via GraphQL API using a personal API key or OAuth 2.1 token
curl -sS https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"{ viewer { id name } }"}'
```

## Configuration and usage
Configure coding agents against the official remote MCP server (`mcp:linear-mcp`) at `https://mcp.linear.app/mcp` (or `https://mcp.linear.app/mcp/readonly` for read-only triage), and use Linear's built-in importers for Jira or GitHub Issues when migrating.

## Limitations and trade-offs
- Cloud-only: cannot be self-hosted or run as a local offline emulator in CI.
- SAML SSO, SCIM provisioning, HIPAA BAA, and higher API rate multipliers require upgrading to Business or Enterprise tiers.

## Security and trust
- Independently audited for SOC 2 Type II, ISO 27001, and GDPR; HIPAA BAA is available on Enterprise (`https://linear.app/security`).
- Restrict coding agents to least-privilege OAuth scopes or `/mcp/readonly` when write mutations are unnecessary.

## Version notes
- Linear follows a rolling SaaS release cadence (`https://linear.app/changelog`); GraphQL schema changes are additive with deprecation headers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Core workflows, docs, importers | Linear docs | 2026-12-16 |
| `ev-002` | Pricing tiers, SAML/API tier gates | Linear pricing | 2026-12-16 |
| `ev-003` | Official remote MCP server & OAuth 2.1 | Linear MCP docs | 2026-12-16 |
| `ev-004` | SOC 2 Type II, ISO 27001, HIPAA | Linear security | 2026-12-16 |

**Unknowns:** Enterprise uptime SLA percentage is contract-specific and not published publicly.
