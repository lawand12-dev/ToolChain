---
schema_version: "2.0.0"
id: "tech:kernel"
record_revision: 2
kind: "cloud_service"
name: "KERNEL"
aliases: ["Kernel", "kernel.sh"]
summary: "Cloud browser infrastructure giving AI agents isolated Chromium sessions with live view, replays, proxies, stealth mode, and persistent profiles via API and SDKs."
primary_category: "agent-ecosystem"
subcategory: "agent-browsers"
tags: ["managed-saas", "free-tier", "api-first", "browser-automation", "mcp", "y-combinator"]
maintainer:
  name: "Kernel"
  type: "company"
  url: "https://www.kernel.sh"
links:
  official_site: "https://www.kernel.sh"
  documentation: "https://www.kernel.sh/docs/"
  repository: null
  changelog: null
  pricing: "https://www.kernel.sh/pricing"
  security_advisories: "https://www.kernel.sh/security"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium hosted browser cloud: free, hobbyist, and start-up plans add monthly credits and concurrency on top of per-GB-second browser-memory usage."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month plus usage, $5/month free credits, 5 concurrent browsers, live view, stealth mode, 3 managed-auth connections."
    - name: "Hobbyist"
      price_usd_month: 30
      summary: "$30/month plus usage, $10/month free credits, 10 concurrent browsers, 7-day session replays, unlimited managed-auth connections."
    - name: "Start-up"
      price_usd_month: 200
      summary: "$200/month plus usage, $50/month free credits, 150 concurrent browsers, BYO proxies, GPU acceleration, regional browsers, 30-day replays."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; high-volume concurrency, 99.9% SLA, SSO, 24/7 Slack support, SOC 2 and HIPAA, zero data retention."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted browser platform rolls continuously; no pinned service version is recorded here."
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
    - statement: "An agent must interact with websites that have no purpose-built API and needs isolated Chromium sessions, CDP/Playwright control, live view, and replays."
      evidence_ids: ["ev-001"]
    - statement: "You need managed browser infrastructure with proxies, stealth/CAPTCHA handling, persistent profiles, and managed auth instead of operating browsers yourself."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "You need to run browsers fully on your own infrastructure with no hosted session service in the loop."
      evidence_ids: ["ev-001"]
    - statement: "Your workload is a simple HTTP fetch better served by a scraping or HTTP API than a full browser session."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Fast managed sessions and observability, traded against per-GB-second usage billing and provider-specific session/profile APIs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:browserbase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both offer cloud browser sessions for agents; KERNEL publishes its own throughput and cold-start comparisons against Browserbase."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kernel browser sessions can be driven with Playwright over the Chrome DevTools Protocol."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:puppeteer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both automate browsers; Kernel provides hosted Chromium sessions while Puppeteer is a local browser automation library."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kernel_api_key", "outbound_https"]
  trust_notes: "Keep the API key server-side, scope vault/payment use, and delete browser sessions when work completes unless persistent managed auth requires otherwise."
evidence:
  - id: "ev-001"
    claim: "Official KERNEL site describes cloud browser sessions for web agents with isolated Chromium, live view, replays, proxies, profiles, Playwright/CDP/WebDriver BiDi, and hosted MCP."
    source_url: "https://www.kernel.sh"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0/month, Hobbyist at $30/month, and Start-up at $200/month, each plus usage billed per GB-second of browser memory."
    source_url: "https://www.kernel.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Kernel in Summer 2025 (S25) as open source infra for AI agents to use the Internet, backed by Accel and Y Combinator."
    source_url: "https://www.ycombinator.com/companies/kernel"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Kernel documentation covers cloud browser sessions for web agents via API and SDKs."
    source_url: "https://www.kernel.sh/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Regions beyond the Start-up plan regional browsers, full SDK package names for Python/Go, and the hosted service license were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "official SDKs", "hosted MCP server", "CLI"]
  auth_methods: ["api_key", "oauth2", "sso (Enterprise)"]
  regions_summary: "Regional browsers are listed from the Start-up plan up; full region list was not pinned here."
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: "99.9% SLA on Enterprise only"
  free_tier_limits: "$5/month free credits, 5 concurrent browsers, live view and stealth mode on Free."
  data_portability: "Browser profiles, vaults, and session replays are provider-managed; export files and recordings via API before leaving."
---

# KERNEL

## Overview
KERNEL (kernel.sh) is hosted browser infrastructure for AI agents: isolated Chromium sessions created on demand and controlled through an API, official SDKs, CLI, or a hosted MCP server. Sessions support Playwright, CDP, and WebDriver BiDi, plus persistent profiles, proxies, stealth mode, managed auth, file transfer, live view, session replays, and telemetry.

## When to use
- An agent must interact with a website rather than a purpose-built API and needs a real Chromium session.
- You need managed proxies, CAPTCHA/stealth handling, persistent profiles, or user-approved managed-auth connections.
- You want browser pools for repeated latency-sensitive work or on-demand browsers for bursty work.

## When to avoid
- You require fully self-hosted browsers with no hosted session service.
- The task is a plain HTTP fetch or static page scrape that does not need browser execution.

## Installation and setup
Install the official TypeScript SDK (Python and Go SDKs are linked from the docs), then authenticate with a KERNEL API key from secret storage:

```bash
npm install @onkernel/sdk
```

## Configuration and usage
Create an isolated browser session through the SDK or REST API, connect tools such as Playwright/CDP to it, and delete the session when the work is complete:

```bash
# authenticate with a KERNEL API key; see https://www.kernel.sh/docs/
# create a browser session, drive it via Playwright/CDP, then inspect live view/replays
```

## Limitations and trade-offs
- Usage is billed per GB-second of browser memory on top of the plan price, so long-lived idle sessions and memory-heavy pages drive cost.
- Session, profile, vault, and replay-retention semantics are KERNEL-specific; concurrency and replay windows scale with plan tier.

## Security and trust
- Treat the API key as a production secret and keep vault/payment capabilities scoped to the agents that need them.
- Use managed auth for logged-in profiles instead of putting credentials or MFA codes into agent conversations.
- Official security information is published at kernel.sh/security; check it before sending sensitive traffic.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted platform rolls continuously and SDK releases are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cloud Chromium sessions, live view, replays, proxies, MCP | kernel.sh | 2026-12-12 |
| `ev-002` | Free $0, Hobbyist $30, Start-up $200 plus usage | kernel.sh/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 company page | ycombinator.com/companies/kernel | 2026-12-12 |

**Unknowns:** Full region list, Python/Go SDK package names, and hosted service license were not pinned here; check official docs before budgeting or integrating.
