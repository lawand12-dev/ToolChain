---
schema_version: "2.0.0"
id: mcp:paypal-mcp
record_revision: 3
kind: mcp_server
name: PayPal MCP Server
aliases: []
summary: "PayPal's official remote MCP server that gives MCP-compatible agents PayPal commerce tools, starting with invoice creation, over authenticated remote connections."
primary_category: agent-ecosystem
subcategory: mcp-servers
tags: [mcp, managed-saas, payments, api-first]
maintainer:
  name: PayPal
  type: company
  url: https://www.paypal.com
external_ids:
  github_repo: paypal/paypal-mcp-server
links:
  official_site: https://www.paypal.com
  documentation: https://developer.paypal.com/ai-tools/mcp-server
  repository: https://github.com/paypal/paypal-mcp-server
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Remote MCP follows PayPal account; standard domestic commercial transactions are 3.49% + fixed fee for PayPal Checkout per official PayPal fees page."
  status: verified
  tiers:
    - name: Plan 1
      price_usd_month: 5
      summary: 'Fixed-pricing example: $5 per month for a music streaming service.'
    - name: Plan 2
      price_usd_month: null
      summary: 'Fixed-pricing example: $100 per year for a gym membership; no fixed monthly price is shown.'
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Official PayPal-hosted remote MCP server at mcp.paypal.com; this record pins the hosted server, not the separate local agent toolkit."
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your MCP client or agent needs PayPal commerce tools such as invoice creation through natural language.
    evidence_ids: ["ev-002"]
  - statement: You want PayPal-hosted MCP access with login-based auth and token-scoped tool visibility instead of wiring PayPal APIs yourself.
    evidence_ids: ["ev-003"]
  avoid_when:
  - statement: The agent must never touch payment or billing data; keep commerce mutations out of the agent's toolset.
    evidence_ids: ["ev-002"]
  - statement: You need a fully self-operated local server; this record pins PayPal's hosted remote server.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: One official connector to PayPal APIs, at the cost of vendor hosting and granting the remote server your PayPal permissions.
    evidence_ids: ["ev-003"]
relationships:
- target_id: mcp:stripe
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are vendor-hosted remote MCP servers for payments; PayPal MCP covers PayPal commerce tools, Stripe MCP covers the Stripe API.
  status: conditional
  evidence_ids: ["ev-001"]
- target_id: "resource:mcp-specification"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "PayPal MCP is a remote Streamable HTTP MCP server operated by PayPal for agent access to PayPal commerce tools."
  status: "conditional"
  evidence_ids: ["ev-001"]
- target_id: "mcp:salesforce-mcp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are vendor-hosted remote MCP servers; PayPal MCP covers PayPal commerce tools, Salesforce MCP covers Salesforce org data and automation."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [paypal_login_oauth, paypal_api_token]
  trust_notes: "Tools are visible only as permitted by the caller's token per official docs; connect least-privilege PayPal credentials, restrict tool visibility, and confirm any money-moving action."
evidence:
- id: ev-001
  claim: Official PayPal developer documentation provides an MCP server quickstart for connecting models to PayPal.
  source_url: https://developer.paypal.com/ai-tools/mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official PayPal blog announces its MCP servers for agentic commerce, with a remote server at mcp.paypal.com using PayPal login and invoicing as the first feature.
  source_url: https://developer.paypal.com/community/blog/paypal-model-context-protocol/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official PayPal blog describes expanding the remote MCP server to the full agent toolkit tools with restricted, token-permitted tool visibility.
  source_url: https://developer.paypal.com/community/blog/mcp-server-toolexpansion/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official pricing page states: Remote MCP follows PayPal account; standard domestic commercial transactions are 3.49% + fixed fee for PayPal Checkout per official PayPal fees page. (accessed 2026-12-12)."
  source_url: https://www.paypal.com/us/business/paypal-business-fees
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-005
  claim: "Official MCP repository for PayPal MCP Server maintained by PayPal: README presents the PayPal MCP server integrating PayPal APIs via function calling (npx @paypal/mcp)."
  source_url: https://github.com/paypal/paypal-mcp-server
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact latest stable version was not pinned during this verification; the hosted server is unversioned in the checked docs.
- The full current tool list and per-tool mutation behaviour were not pinned beyond official documentation references.
- The separate local PayPal agent toolkit distribution was not pinned in this hosted-server record.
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
  remote_url: https://mcp.paypal.com
  env_vars: []
---

# PayPal MCP Server

## Overview
The PayPal MCP Server is PayPal's official Model Context Protocol server for agentic commerce. PayPal operates a remote MCP endpoint at `mcp.paypal.com` that connects prebuilt PayPal API functions to MCP-compatible clients, so a merchant's agent can create invoices and carry out other PayPal operations from natural language instead of bespoke API integration.

This record pins the PayPal-hosted remote server. PayPal also documents a local agent toolkit distribution; that self-operated option is a separate record choice, so `repository` and `spec.install_command` are null here.

## When to use
- Your MCP client or agent needs PayPal commerce tools such as invoice creation through natural language.
- You want PayPal-hosted MCP access with login-based auth and token-scoped tool visibility instead of wiring PayPal APIs yourself.

## When to avoid
- The agent must never touch payment or billing data; keep commerce mutations out of the agent's toolset.
- You need a fully self-operated local server; this record pins PayPal's hosted remote server.

## Installation and setup
No local server to run for the remote server: add PayPal's remote MCP endpoint to your MCP client and complete PayPal login per the official quickstart:

```bash
Remote MCP endpoint: https://mcp.paypal.com  # add in your MCP client, then sign in to PayPal
```

## Configuration and usage
Connect with the PayPal account and token scope the agent should act under, and keep money-moving tools behind human confirmation:

```text
mcp.paypal.com  # tools visible are restricted to those permitted by your token, per official docs
```

## Limitations and trade-offs
- Hosted remote server only in this record: repository is null because the pinned server is operated by PayPal.
- The server can perform real PayPal mutations with your credentials; blast radius is your PayPal permissions, not a sandbox.
- PayPal's blog disclaimer states MCP output can be inaccurate; verify invoices and amounts before relying on them.

## Security and trust
- Tools are visible only as permitted by the caller's token per official docs; connect least-privilege PayPal credentials, restrict tool visibility, and confirm any money-moving action.

## Version notes
Recorded with `latest_stable: null`: PayPal operates this as a hosted, unversioned service and publishes no server release version in the checked docs, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official PayPal developer documentation provides an MCP server quick | Official primary source | 2026-12-11 |
| `ev-002` | Official PayPal blog announces its MCP servers for agentic commerce, | Official primary source | 2026-12-11 |
| `ev-003` | Official PayPal blog describes expanding the remote MCP server with t | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; the hosted server is unversioned in the checked docs.
