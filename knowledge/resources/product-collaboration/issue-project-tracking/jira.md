---
schema_version: "2.1.0"
id: tech:jira
record_revision: 1
kind: cloud_service
name: Jira
aliases:
  - Atlassian Jira
  - Jira Cloud
summary: Enterprise-configurable issue tracking, agile planning, and workflow governance platform by Atlassian with REST APIs and the official Rovo MCP server.
primary_category: product-collaboration
subcategory: issue-project-tracking
tags:
  - managed-saas
  - free-tier
  - api-first
  - mcp
  - workflows
maintainer:
  name: Atlassian
  type: company
  url: https://www.atlassian.com
external_ids: {}
links:
  official_site: https://www.atlassian.com/software/jira
  documentation: https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/
  repository: null
  changelog: https://confluence.atlassian.com/cloud/blog
  pricing: https://www.atlassian.com/software/jira/pricing
  security_advisories: https://www.atlassian.com/trust/security/advisories
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Free up to 10 users (no Rovo MCP); Standard, Premium, and Enterprise per-user tiers include Rovo MCP with credit pools.
  status: verified
  billing_metric: per_seat
  pricing_traps:
    - sso_tax
    - seat_tier_cliff
    - api_gated_by_tier
  scale_cost_warning: Rovo MCP server access is excluded from Free plans and consumes monthly Rovo credits; SAML SSO requires Atlassian Guard add-on pricing.
  evidence_ids:
    - ev-002
    - ev-003
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Up to 10 users; core boards and backlogs; excludes Rovo AI and official Rovo MCP server access.
    - name: Standard
      price_usd_month: 9.7
      summary: Per-user monthly tier with custom workflows, user roles, and Rovo MCP server access with baseline monthly credits.
    - name: Premium
      price_usd_month: null
      summary: Per-user tier adding cross-project Plans, sandbox environments, IP allowlisting, 99.9% uptime SLA, and larger Rovo credit pools.
    - name: Enterprise
      price_usd_month: null
      summary: Annual enterprise contract with unlimited sites, Atlassian Analytics, 99.95% uptime SLA, and multi-region data residency.
platforms:
  - cloud
  - browser
  - ios
  - android
languages:
  - Java
  - TypeScript
target_ecosystems:
  - polyglot
runtime_targets:
  - cloud-saas
manifest_file: none
software_status:
  state: active
  replaced_by: null
  note: Jira Cloud is Atlassian's primary platform; Atlassian Server reached EOL and Data Center is enterprise-only.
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
    - statement: Mid-market or enterprise organizations require deep custom issue workflows, field-level permissions, JQL reporting, and tight Confluence/Bitbucket integration.
      evidence_ids:
        - ev-001
    - statement: Teams need isolated sandbox environments (Premium+) and formal enterprise compliance or data residency controls.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Small startup teams want zero-configuration speed and cannot afford a part-time or dedicated Jira administrator.
      evidence_ids:
        - ev-001
    - statement: Agents must connect via official MCP on a free tier without Rovo credit metering.
      evidence_ids:
        - ev-003
  tradeoffs:
    - statement: Unmatched enterprise configurability and Atlassian ecosystem breadth traded against steeper learning curve, admin sprawl, and add-on SSO/credit pricing.
      evidence_ids:
        - ev-001
        - ev-002
        - ev-003
relationships:
  - target_id: mcp:atlassian-mcp
    relation: controlled_by_mcp
    status: verified
    conditions: Official Atlassian Rovo remote MCP server at https://mcp.atlassian.com/v2/mcp (requires Standard+ plan and Rovo credits).
    evidence_ids:
      - ev-003
  - target_id: tech:linear
    relation: alternative_to
    status: verified
    conditions: Choose Jira for complex enterprise workflow customization and Atlassian suite governance; choose Linear for fast opinionated software teams.
    evidence_ids:
      - ev-001
  - target_id: tech:confluence
    relation: works_with
    status: verified
    conditions: Native Atlassian Teamwork Graph linking between Jira issues and Confluence documentation pages.
    evidence_ids:
      - ev-001
      - ev-003
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - atlassian_oauth_or_api_token
    - outbound_https
  compliance_certifications:
    - soc2_type2
    - iso27001
    - hipaa_baa
    - gdpr_dpa
  ai_training_opt_out: default_off
  data_residency_regions:
    - US
    - EU
    - AU
    - UK
    - JP
  trust_notes: Scope OAuth 2.1 tokens to specific Jira projects; avoid global site-admin API tokens for automated agents.
lock_in:
  level: high
  database_portable: false
  auth_portable: false
  storage_portable: false
  export_formats:
    - csv
    - json
    - xml
  bulk_export_api: true
  self_service_export_without_support: true
  self_hostable: false
  self_host_complexity: not_applicable
  local_dev_parity: cloud_only
  notes: Issues export to CSV/JSON/XML, but custom workflow schemes, automation rules, and Marketplace app data rarely migrate cleanly.
agent_access:
  mcp_server_id: mcp:atlassian-mcp
  mcp_official: true
  mcp_transports:
    - streamable_http
  cli_command: null
  cli_json_output: null
  api_style: rest
  openapi_spec_url: https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json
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
    - admin
  webhooks: true
  sandbox_mode: true
  dry_run_supported: false
  idempotency_keys: false
  rate_limit_headers: true
  rate_limit_notes: REST API enforces per-tenant point budgets with Retry-After headers; Rovo MCP calls draw from monthly Rovo credits.
  human_only_gaps:
    - Atlassian Guard SSO setup, billing changes, and Marketplace app installation require org admin UI.
human_fit:
  team_sizes:
    - growth_20_200
    - enterprise_200_plus
  target_roles:
    - engineers
    - product_managers
    - non_technical_ops
  learning_curve: high
  setup_time: days_to_weeks
  workflow_style: highly_configurable
  admin_overhead: dedicated_admin
  migration_effort: high
  official_importers:
    - CSV
    - JSON
    - Trello
    - Asana
  migration_notes: Complex custom fields and workflow permissions require planning when migrating in or out of Jira.
ecosystem_health:
  maintainer_bus_factor: foundation_or_org
  governance_model: commercial_saas
  release_cadence: weekly
  ownership_transfer_flag: false
operations:
  uptime_sla_percent: 99.9
  status_page_url: https://jira-software.status.atlassian.com
  trust_center_url: https://www.atlassian.com/trust
  sso_enterprise_gated: true
  compliance_certifications:
    - soc2_type2
    - iso27001
    - hipaa_baa
    - gdpr_dpa
  ai_training_opt_out: default_off
  data_residency_regions:
    - US
    - EU
    - AU
    - UK
    - JP
evidence:
  - id: ev-001
    claim: Official Atlassian Jira Cloud REST v3 documentation covers issues, workflows, JQL search, permissions, and webhooks.
    source_url: https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/
    source_tier: tier1_official_primary
    version_scope: v3
    observed_at: "2026-12-16"
  - id: ev-002
    claim: Official Atlassian Jira pricing page lists Free (up to 10 users), Standard, Premium (sandbox + 99.9% SLA), and Enterprise tiers.
    source_url: https://www.atlassian.com/software/jira/pricing
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
  - id: ev-003
    claim: Official Atlassian Rovo MCP Server guide documents the remote endpoint at mcp.atlassian.com/v2/mcp with OAuth 2.1 and API token auth.
    source_url: https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/
    source_tier: tier1_official_primary
    version_scope: v2
    observed_at: "2026-12-16"
  - id: ev-004
    claim: Official Atlassian Trust Center documents SOC 2 Type II, ISO 27001, GDPR, HIPAA, and multi-region data residency.
    source_url: https://www.atlassian.com/trust
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: "2026-12-16"
unknowns:
  - Exact per-seat pricing fluctuates by user-count volume brackets and Atlassian Guard add-ons; verify live quotes on atlassian.com/software/jira/pricing.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
    - MCP
  auth_methods:
    - oauth2
    - api_key
  compliance_certifications:
    - SOC 2 Type II
    - ISO 27001
    - GDPR
    - HIPAA (Enterprise)
  sla_uptime: 99.9% (Premium), 99.95% (Enterprise)
  free_tier_limits: Up to 10 users; excludes Rovo MCP server.
  data_portability: CSV, JSON, and XML export available, though custom workflows and Marketplace app state are vendor-specific.
---

# Jira

## Overview
Jira Cloud is Atlassian's highly configurable issue tracking, agile planning, and workflow governance platform. It pairs a comprehensive REST v3 API and OpenAPI schema with Atlassian's official hosted Rovo MCP server (`mcp:atlassian-mcp`) for AI agent integration across Jira and Confluence.

## When to use
- Growth and enterprise organizations requiring custom approval workflows, strict role/field permissions, sandbox environments, and multi-region data residency.
- Organizations already standardized on Confluence, Bitbucket, and Jira Service Management.

## When to avoid
- Early-stage startups wanting zero admin overhead and fast opinionated issue tracking (where Linear fits better).
- Free-tier teams expecting official MCP access without paid Standard+ plans and Rovo credit budgets.

## Installation and setup
Jira Cloud is vendor-hosted; authenticate against REST v3 with OAuth 2.1 or a scoped API token:

```bash
curl -sS "https://your-domain.atlassian.net/rest/api/3/myself" \
  -u "user@example.com:$ATLASSIAN_API_TOKEN" \
  -H "Accept: application/json"
```

## Configuration and usage
Connect AI coding agents through `mcp:atlassian-mcp` (`https://mcp.atlassian.com/v2/mcp`) using OAuth 2.1 or scoped API tokens, and use Jira Premium sandboxes to validate destructive automations before production rollout.

## Limitations and trade-offs
- High administrative overhead: complex workflow schemes and custom fields often require dedicated Jira admins.
- SAML SSO requires Atlassian Guard add-on billing, and Rovo MCP usage consumes monthly Rovo credits.

## Security and trust
- Certified for SOC 2 Type II, ISO 27001, GDPR, and Enterprise HIPAA (`https://www.atlassian.com/trust`).
- Enforce project-scoped OAuth permissions for agents rather than site-administrator credentials.

## Version notes
- Jira Cloud REST API v3 is current; legacy v2 endpoints remain in maintenance. Atlassian Server is EOL.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Jira Cloud REST v3 API & workflows | Atlassian developer docs | 2026-12-16 |
| `ev-002` | Jira Cloud plans & SLAs | Atlassian pricing | 2026-12-16 |
| `ev-003` | Official Atlassian Rovo MCP server | Atlassian support docs | 2026-12-16 |
| `ev-004` | Compliance & data residency | Atlassian Trust Center | 2026-12-16 |

**Unknowns:** Exact volume-bracket seat prices and Atlassian Guard add-on costs vary by seat count.
