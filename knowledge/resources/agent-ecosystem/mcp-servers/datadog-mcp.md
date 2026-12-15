---
schema_version: "2.0.0"
id: mcp:datadog-mcp
record_revision: 2
kind: mcp_server
name: Datadog MCP Server
aliases: []
summary: "Datadog's official remote MCP server that gives MCP-compatible AI agents structured access to observability data across Datadog products."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, observability, api-first, metrics]
maintainer:
  name: Datadog
  type: company
  url: https://www.datadoghq.com
external_ids: {}
links:
  official_site: https://www.datadoghq.com/product/ai/mcp-server/
  documentation: https://docs.datadoghq.com/mcp_server/
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Remote MCP accesses Datadog products priced per host/user and usage; APM standalone is $36/host/month billed annually and extra containers are $0.002/container/hour, per official pricing page."
  status: verified
  tiers:
    - name: 1M-10M MFCRs
      price_usd_month: 55
      summary: $55 per month billed annually for 1 million Monthly Flag Configuration Requests (MFCRs); usage below 1 million monthly requests is free.
    - name: 10M+ MFCRs
      price_usd_month: null
      summary: 'Usage-based, priced per additional 1 million MFCRs: $45 annual, $73 monthly, or $92 on-demand; contact Datadog for pricing.'
    - name: APM
      price_usd_month: 36
      summary: $36 per host per month, billed annually; on-demand is available.
    - name: APM Pro
      price_usd_month: 41
      summary: $41 per host per month, billed annually; on-demand is available.
    - name: APM Enterprise
      price_usd_month: 47
      summary: $47 per host per month, billed annually; on-demand is available.
    - name: On-Call
      price_usd_month: 20
      summary: $20 per seat per month; seats are billed independently.
    - name: Incident Management
      price_usd_month: 30
      summary: $30 per seat per month; seats are billed independently.
    - name: Incident Response bundle
      price_usd_month: 40
      summary: $40 per seat per month; one seat pool covers both On-Call and Incident Management.
    - name: Product Analytics
      price_usd_month: null
      summary: Starting at $0.80 per 1,000 sessions per month on full traffic, billed annually or $1.20 on-demand; usage-based.
    - name: Session Replay
      price_usd_month: null
      summary: Starting at $2.50 per 1,000 sessions per month, billed annually or $3.60 on-demand; usage-based.
    - name: Export Pipelines
      price_usd_month: null
      summary: Starting at $0.10 per 1,000 sessions per month, billed annually or $0.15 on-demand; usage-based.
    - name: RUM Measure
      price_usd_month: null
      summary: Starting at $0.15 per 1,000 sessions per month, billed annually or $0.22 on-demand; usage-based.
    - name: RUM Investigate
      price_usd_month: null
      summary: Starting at $3 per 1,000 sessions per month, billed annually or $4.50 on-demand; usage-based.
    - name: RUM Managed Archive
      price_usd_month: null
      summary: Usage-based per 1,000 sessions per month; 1-month storage is $0.20 billed annually or $0.30 on-demand, while other storage durations show contact-for-pricing.
    - name: RUM Profiling
      price_usd_month: null
      summary: Starting at $3 per 1,000 sessions per month, billed annually or $4.50 on-demand; usage-based add-on to RUM Measure.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Official Datadog-hosted remote MCP server, generally available; it forwards the signed-in user's or a service account's own Datadog permissions."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your MCP client or coding agent needs live Datadog metrics, logs, traces, monitors, or dashboards in context.
    evidence_ids: ["ev-002"]
  - statement: You want Datadog-hosted MCP access that enforces each user's existing Datadog permissions, including gated write tools.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted MCP server you operate yourself; this record is Datadog's official remote server.
    evidence_ids: ["ev-002"]
  - statement: Your Datadog site is a GovCloud site, which official docs state is not supported for this MCP server.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Remote access to most Datadog products in one place, at the cost of vendor hosting, site restrictions, and fair-use rate limits set by Datadog.
    evidence_ids: ["ev-002"]
relationships:
- target_id: mcp:mcp-grafana
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both expose observability data to MCP agents; Datadog MCP covers Datadog products, Grafana MCP covers Grafana dashboards and datasources.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:datadog
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: The Datadog MCP Server queries the Datadog platform and forwards the caller's Datadog credentials and permissions.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:cursor"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Datadog's MCP documentation describes the remote server giving AI assistants structured access to observability data, so MCP clients such as Cursor connect to it."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [datadog_oauth_consent, datadog_api_or_service_access_token]
  trust_notes: "The server cannot exceed the connected user's Datadog permissions, and write tools require matching permissions; connect least-privilege users, restrict toolsets, and audit tool calls."
evidence:
- id: ev-001
  claim: Official Datadog product page presents the Datadog MCP Server for AI-agent access to observability data.
  source_url: https://www.datadoghq.com/product/ai/mcp-server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Datadog MCP Server documentation describes remote structured access to APM, logs, metrics, monitors, dashboards, and security signals, forwarding caller permissions.
  source_url: https://docs.datadoghq.com/mcp_server/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Remote MCP accesses Datadog products priced per host/user and usage; APM standalone is $36/host/month billed annually and extra containers are $0.002/container/hour, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.datadoghq.com/pricing/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact per-site remote endpoint URLs and per-client setup steps were not pinned here; follow the official setup page for your Datadog site.
- The full toolset list and which tools mutate state were not pinned beyond official docs references.
spec:
  transports: [streamable_http]
  read_only: false
  auth_methods: [oauth2, bearer_token]
  capabilities: [tools]
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: null
  remote_url: null
  env_vars: []
---

# Datadog MCP Server

## Overview
The Datadog MCP Server is Datadog's official remote Model Context Protocol server. It bridges an AI agent's observability data in Datadog — metrics, logs, traces, monitors, dashboards, security signals, and more — as structured MCP tools, so coding agents such as Claude Code, Cursor, or Codex can query live production context.

Datadog states the server forwards the signed-in user's (or a service account's) own credentials, so existing Datadog access controls apply exactly; write operations require the corresponding permission and are checked per tool call. This hosted record is distinct from Datadog's narrower local Code Security MCP server.

## When to use
- Your MCP client or coding agent needs live Datadog metrics, logs, traces, monitors, or dashboards in context.
- You want Datadog-hosted MCP access that enforces each user's existing Datadog permissions, including gated write tools.

## When to avoid
- You need a self-hosted MCP server you operate yourself; this record is Datadog's official remote server.
- Your Datadog site is a GovCloud site, which official docs state is not supported for this MCP server.

## Installation and setup
No local server to run for the official server: add Datadog's remote MCP server to your MCP client for your Datadog site and complete OAuth login (or a Bearer access token) per the official setup page:

```bash
Remote MCP connector: configured in your MCP client with Datadog OAuth sign-in
```

## Configuration and usage
Connect with a least-privilege Datadog user, limit toolsets at connection time, and keep write tools behind confirmation:

```text
search_datadog_logs  # example tool; restrict toolsets at connection time per official docs
```

## Limitations and trade-offs
- Hosted remote server only: repository is null because there is no self-hosted Datadog MCP server in this record.
- Not supported on GovCloud sites per official docs, and subject to Datadog fair-use rate limits.

## Security and trust
- The server cannot exceed the connected user's Datadog permissions, and write tools require matching permissions; connect least-privilege users, restrict toolsets, and audit tool calls.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Datadog product page presents the Datadog MCP Server for AI-age | Official primary source | 2026-12-11 |
| `ev-002` | Official Datadog MCP Server documentation describes remote structured ac | Official primary source | 2026-12-11 |

**Unknowns:** Exact per-site remote endpoint URLs and per-client setup steps were not pinned here; follow the official setup page for your Datadog site.
