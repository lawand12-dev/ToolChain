---
schema_version: "2.0.0"
id: "tech:manufact"
record_revision: 3
kind: "cloud_service"
name: "Manufact"
aliases: ["Manufact MCP Cloud", "mcp-use cloud"]
summary: "Cloud infrastructure that hosts, publishes, monitors, and evals MCP servers and plugin listings for ChatGPT, Claude, Cursor, and other agent clients."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["managed-saas", "free-tier", "api-first", "mcp", "evaluation", "y-combinator"]
maintainer:
  name: "Manufact"
  type: "company"
  url: "https://manufact.com"
links:
  official_site: "https://manufact.com"
  documentation: "https://docs.mcp-use.com"
  repository: null
  changelog: null
  pricing: "https://manufact.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium MCP cloud: free and pay-as-you-go usage-credit plans, Pro subscription with included usage, Enterprise custom; usage billed per tool call, eval, and GB."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month with $5 included monthly usage credits, 1 project, 1 team member, 30-day analytics, evals and publishing checks included."
    - name: "Pay as you go"
      price_usd_month: 0
      summary: "No subscription fee; $10/month included usage credits, 10 projects, 10 team members, spending limits, additional usage billed per rates."
    - name: "Pro"
      price_usd_month: 250
      summary: "$250/month billed annually ($3,000/year; $300/month on monthly billing) with $300/month included usage, unlimited projects and team."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom terms: 365-day analytics, SSO/SAML, RBAC, self-hosting, global region, custom SLA, and external MCP connections."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted MCP platform for third-party MCP servers; it is not itself an MCP server record. The mcp-use OSS framework is separate."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need to deploy, preview, and ship an MCP server or MCP App to ChatGPT, Claude, and other marketplaces from GitHub or a CLI."
      evidence_ids: ["ev-001"]
    - statement: "You want MCP-first analytics, publishing checks, submission packs, and cross-client evals gating releases in CI."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need a single self-hosted MCP server with no marketplace distribution, analytics, or eval requirements."
      evidence_ids: ["ev-001"]
    - statement: "Your server must run only on your own infrastructure and Enterprise external-connection/self-hosting terms are not acceptable."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One-click deploys, previews, checks, and analytics, traded against usage metering for tool calls, eval runs, publishing runs, and bandwidth."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:fastmcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Manufact offers build presets including FastMCP for Python and TypeScript MCP servers, with Dockerfile stacks and preview MCP URLs for other stacks."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:mcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Manufact hosts, publishes, and monitors MCP servers consumed by MCP clients."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:cursor"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Manufact-published MCP servers and plugins serve agent clients such as Claude, Cursor, and ChatGPT."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["github_app_connection", "manufact_api_access", "outbound_https_mcp_endpoint"]
  trust_notes: "Scope repo/CLI deploy credentials, review marketplace submission packs before publishing, and note that hosted MCP servers execute with your server code and credentials."
evidence:
  - id: "ev-001"
    claim: "Official Manufact site describes an MCP cloud to deploy from GitHub/CLI, run publishing checks and submission packs, monitor MCP-first analytics, and run evals across harnesses and clients."
    source_url: "https://manufact.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0/month, Pay as you go with no subscription fee, Pro at $250/month billed annually or $300/month monthly, and Enterprise custom."
    source_url: "https://manufact.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Manufact in Summer 2025 (S25) as cloud infrastructure for MCP servers and Claude/ChatGPT plugins, from the mcp-use team."
    source_url: "https://www.ycombinator.com/companies/manufact"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Manufact Terms of Service govern use of the MCP hosting platform."
    source_url: "https://manufact.com/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted platform license, full region list, and graduated usage rates by volume/date were not pinned here; check manufact.com/pricing.md before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST/CLI deploy", "hosted MCP endpoints (streamable HTTP)", "MCP management server", "preview deployments"]
  auth_methods: ["api_key", "github_app", "sso/saml (Enterprise)"]
  regions_summary: "Default region on lower plans; US/EU/APAC and global region on Pro and Enterprise."
  compliance_certifications: ["SOC 2 (Pro and Enterprise)", "ISO 27001 (Pro and Enterprise)"]
  sla_uptime: "Custom SLA on Enterprise only"
  free_tier_limits: "$5/month included usage credits, 1 project, and 1 team member on Free; evals are included on every plan."
  data_portability: "MCP server code stays in your Git Repository; analytics history, listings, and submission packs are Manufact-managed artifacts."
---

# Manufact

## Overview
Manufact is a cloud platform that hosts MCP servers and gets them listed in agent marketplaces. Connect a GitHub repo or use the CLI to deploy with per-branch previews, run publishing checks and evals across real clients and harnesses, generate marketplace submission packs, and monitor MCP-first analytics. It hosts third-party MCP servers; it is not recorded here as an `mcp_server` itself.

## When to use
- You ship an MCP server or MCP App to ChatGPT, Claude, Copilot, Gemini Enterprise, Cursor, Codex, or similar surfaces.
- You want publishing/pre-submission checks, E2E tool checks, and eval suites that gate releases.
- You need per-client, per-tool usage, latency, error, and user-intent analytics for your MCP.

## When to avoid
- A single self-hosted MCP server with no marketplace or analytics needs is enough.
- Hosting, analytics, or submission-pack generation on a third-party cloud is not permitted and Enterprise terms cannot be met.

## Installation and setup
Log in with the mcp-use CLI and deploy from your repo (or connect the GitHub App once for push-to-deploy):

```bash
npx @mcp-use/cli login
npx @mcp-use/cli deploy
```

## Configuration and usage
TypeScript and Python servers get build presets (including mcp-use and FastMCP), other stacks use a Dockerfile, and every branch gets a preview MCP URL. Companies can also manage deployments, logs, checks, evals, and analytics through Manufact's hosted MCP server at `https://mcp.manufact.com/mcp`.

## Limitations and trade-offs
- Usage is metered in included credits and beyond: tool calls per 1k, eval runs, publishing-check runs, egress GB, LLM tokens, and build minutes.
- External MCP connections (testing a server hosted elsewhere) and self-hosting are Enterprise features; lower plans host on Manufact.

## Security and trust
- Review GitHub App permissions and CLI credentials, and treat hosted MCP deployments as production code running with your server's credentials.
- Check marketplace submission packs and auth flows before publishing; Pro/Enterprise list SOC 2 and ISO 27001.
- Trust-center and security details are linked from manufact.com; verify current terms before connecting production data sources.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted platform rolls continuously, and marketplace requirements change per client.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Deploy, publish checks, analytics, and evals for MCP | manufact.com | 2026-12-12 |
| `ev-002` | Free $0, Pay as you go $0 fee, Pro $250/mo annually, Enterprise custom | manufact.com/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 company page | ycombinator.com/companies/manufact | 2026-12-12 |

**Unknowns:** Platform license, full region list, and current graduated usage rates were not pinned here; check `/pricing.md` on the official site before budgeting.
