---
schema_version: 2.0.0
id: mcp:stripe
record_revision: 2
kind: mcp_server
name: Stripe MCP Server
aliases:
- stripe-mcp
- mcp.stripe.com
summary: Stripe's hosted remote MCP server exposing Stripe API search/read/write tools to agents over HTTP with OAuth or agent API keys.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- managed-saas
- payments
- api-first
maintainer:
  name: Stripe
  type: company
  url: https://stripe.com
external_ids: {}
links:
  official_site: https://stripe.com
  documentation: https://docs.stripe.com/mcp
  repository: null
  changelog: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "usage_based"
  summary: Hosted Stripe-operated server; access follows your Stripe account and its permissions, with no separate MCP price published in the checked docs.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
    - name: Standard pricing
      price_usd_month: null
      summary: Pay-as-you-go pricing or subscription plans; per-product pricing, with no setup or hidden fees.
    - name: Custom pricing
      price_usd_month: null
      summary: Custom package for businesses with large volume or unique business models; contact sales for pricing, with IC+ pricing and volume and multi-product discounts.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted remote-only service at mcp.stripe.com; no public server repository was found (candidate stripe/mcp returned 404).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agent must search Stripe API methods or perform reviewed Stripe operations via MCP.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: Offline/local work or agents that must never touch payment data.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: stripe_api_write reaches much of the Stripe API; human-confirmation and tool-approval controls are essential.
    evidence_ids:
    - ev-002
relationships:
- target_id: resource:mcp-specification
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Remote Streamable HTTP MCP server operated by Stripe at https://mcp.stripe.com.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "mcp:paypal-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-hosted remote MCP servers for payments; Stripe MCP covers the Stripe API, PayPal MCP covers PayPal commerce tools."
  status: "conditional"
  evidence_ids:
  - ev-001
- target_id: "mcp:vercel-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-hosted remote MCP servers; Stripe MCP exposes Stripe API tools, Vercel MCP exposes Vercel project tools."
  status: "conditional"
  evidence_ids:
  - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - stripe_oauth_session
  - stripe_agent_api_key
  trust_notes: Prefer OAuth with per-account sandbox/live scoping or least-permission agent API keys; enable client tool approval and human confirmation for writes.
evidence:
- id: ev-001
  claim: Official Stripe docs describe the hosted Stripe MCP server at https://mcp.stripe.com with OAuth and agent API key authentication, tool approval, and human-confirmation flows.
  source_url: https://docs.stripe.com/mcp
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: Stripe docs list MCP tools including stripe_api_search, stripe_api_read, stripe_api_write, account, and Treasury tools, with per-account sandbox/live scoping.
  source_url: https://docs.stripe.com/mcp
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Hosted Stripe MCP has no separate MCP price in official MCP docs; underlying Stripe payments are 2.9% + $0.30 per successful transaction for domestic cards per Stripe pricing page. (accessed 2026-12-12)."
  source_url: https://stripe.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- No public source repository or server license was verified (stripe/mcp is not a public repo); the service is hosted and closed.
- No separate MCP pricing was published in the checked Stripe docs; do not assume a price.
spec:
  transports:
  - streamable_http
  read_only: false
  auth_methods:
  - oauth2
  - bearer_token
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: claude mcp add --transport http stripe https://mcp.stripe.com/
  remote_url: https://mcp.stripe.com
  env_vars:
  - name: AGENT_API_KEY
    required: false
    secret: true
    purpose: Stripe agent API key used as a bearer token for autonomous clients (OAuth preferred interactively).
---

# Stripe MCP Server

## Overview
The Stripe MCP Server is Stripe's hosted remote MCP endpoint (`https://mcp.stripe.com`), documented at docs.stripe.com/mcp. It exposes Stripe API discovery/read/write tools (`stripe_api_search`, `stripe_api_details`, `stripe_api_read`, `stripe_api_write`), account and Treasury tools, and documentation search, authenticated by OAuth sessions or scoped agent API keys. No public server repository exists; the candidate `stripe/mcp` repo returns 404.

## When to use
- Agents that need Stripe API operations (customers, prices, payment links, refunds) through MCP.
- Sandbox experimentation with strict tool approval before any live write.

## When to avoid
- Anything touching live payment data without human confirmation and approval settings.
- Clients that cannot do streamable HTTP or OAuth.

## Installation and setup
Add the remote server to a supporting client, for example Claude Code:

```bash
claude mcp add --transport http stripe https://mcp.stripe.com/
```

## Configuration and usage
Authenticate with the OAuth flow (`/mcp` then authorize) for interactive clients, or an agent API key passed as a bearer token for autonomous clients. Sessions are scoped per Stripe account/environment (sandbox vs live), and admins manage access in Dashboard settings. Stripe recommends the `stripe agent setup` plugin flow for automatic configuration.

## Limitations and trade-offs
- The generic API write tool can reach most Stripe write endpoints; confirmation rules, not the tool list, are the guardrail.
- OAuth refresh tokens expire after 14 days per Stripe docs; reconnect when sessions lapse.

## Security and trust
- Enable your client's tool-approval setting and Stripe human confirmations for sensitive actions.
- Use sandbox accounts and least-permission agent API keys; full-access secret keys are being retired for MCP (before 2027-01-11 per docs).

## Version notes
Recorded as `unversioned`: Stripe operates this as a hosted service and publishes no server release version in the checked docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Stripe docs describe the hosted Stripe MCP server at https://mcp.stripe.com with OAuth and agent API key authentication, tool approval, and human-confirmation flows. | docs.stripe.com/mcp | 2026-12-11 |
| `ev-002` | Stripe docs list MCP tools including stripe_api_search, stripe_api_read, stripe_api_write, account, and Treasury tools, with per-account sandbox/live scoping. | docs.stripe.com/mcp | 2026-12-11 |

**Unknowns:** No public source repository or server license was verified (stripe/mcp is not a public repo); the service is hosted and closed. No separate MCP pricing was published in the checked Stripe docs; do not assume a price.
