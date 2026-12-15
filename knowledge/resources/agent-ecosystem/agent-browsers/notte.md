---
schema_version: "2.0.0"
id: "tech:notte"
record_revision: 2
kind: "cloud_service"
name: "Notte"
aliases: ["Notte Labs", "nottelabs/notte"]
summary: "Full-stack cloud browser platform for AI agents with hosted sessions, personas, secret vaults, serverless browser functions, retries and replays."
primary_category: "agent-ecosystem"
subcategory: "agent-browsers"
tags: ["managed-saas", "free-tier", "api-first", "browser-automation", "mcp", "sspl", "y-combinator"]
maintainer:
  name: "Notte Labs"
  type: "company"
  url: "https://www.notte.cc"
external_ids:
  github_repo: "nottelabs/notte"
links:
  official_site: "https://www.notte.cc"
  documentation: "https://docs.notte.cc/"
  repository: "https://github.com/nottelabs/notte"
  changelog: "https://github.com/nottelabs/notte/releases"
  pricing: "https://notte.cc/pricing"
  security_advisories: "https://notte.cc/security"
license:
  spdx: "SSPL-1.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Credit-based freemium cloud browsers: plans grant monthly credits spent on sessions, functions, proxies, and LLM tokens at usage rates."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 with $10 one-time credits, 5 concurrent browsers, 15-minute sessions; credits cover sessions, proxies, LLMs, and functions."
    - name: "Developer"
      price_usd_month: 20
      summary: "$20/month with $20 monthly credits, 25 concurrent browsers/agents/functions, 120-minute sessions."
    - name: "Startup"
      price_usd_month: 100
      summary: "$100/month with $100 monthly credits, 100 concurrent browsers/agents/functions, BYO keys and proxies, 300-minute sessions."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom credits, limits, compliance, and support under separately scoped commercial terms."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform is the primary product and rolls continuously; the OSS repo latest release is recorded under versions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10.35"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2024-12-31"
fit:
  use_when:
    - statement: "Agents must complete dynamic, stateful web workflows such as account creation, authenticated dashboards, form submission, and data collection."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You want cloud sessions with residential proxies, CAPTCHA handling, personas, credential vaults, and reusable serverless Browser Functions in one platform."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need to drive a local browser with scripted selectors and can operate Puppeteer/Playwright yourself."
      evidence_ids: ["ev-001"]
    - statement: "SSPL-1.0 copyleft terms for the open-source components are incompatible with your distribution model."
      evidence_ids: ["ev-004"]
  tradeoffs:
    - statement: "Managed stealth, personas, vaults, and functions simplify production agents, traded against credit-metered usage and SSPL-licensed components."
      evidence_ids: ["ev-002", "ev-004"]
relationships:
  - target_id: "tech:browserbase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide cloud browsers; Notte adds AI agents/functions, persona identities, secret vaults, and the Anything API."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Notte can connect an existing Playwright script to a browser session over CDP."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:browser-use"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both automate browsers for AI agents; Notte provides cloud sessions and browser functions while Browser Use focuses on stealth browser infrastructure."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["notte_api_key", "outbound_https"]
  trust_notes: "Keep credentials in Notte secret vaults rather than passing them to LLMs, scope API keys per workspace, and review replay/log retention before regulated use."
evidence:
  - id: "ev-001"
    claim: "Official Notte site describes a full-stack browser platform for AI agents: cloud sessions, AI web agents, serverless Browser Functions, personas, secret vaults, scraping, and MCP."
    source_url: "https://www.notte.cc"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0 with $10 credits, Developer at $20/month, and Startup at $100/month, with usage billed for sessions, functions, proxies, and LLM tokens."
    source_url: "https://notte.cc/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Notte in Summer 2025 (S25) as browser infrastructure for AI agents: sessions, auth, proxies, and payments."
    source_url: "https://www.ycombinator.com/companies/notte"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "The nottelabs/notte GitHub LICENSE is Server Side Public License 1.0 (SSPL-1.0)."
    source_url: https://raw.githubusercontent.com/nottelabs/notte/main/LICENSE
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nottelabs/notte releases publish the 1.x release history used for tracked majors."
    source_url: https://github.com/nottelabs/notte/releases
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nottelabs/notte release v1.10.35 confirms latest stable version 1.10.35 published 2026-12-13."
    source_url: https://github.com/nottelabs/notte/releases/tag/v1.10.35
    source_tier: "tier1_official_primary"
    version_scope: "1.10.35"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Notte documentation describes controlling browsers with Playwright over CDP and integrating Browser Use."
    source_url: https://docs.notte.cc/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Browser Use documentation describes stealth browser infrastructure and hosted agents for AI browser automation."
    source_url: https://docs.browser-use.com/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Hosted platform and OSS component versions move independently; full Enterprise terms, regions, and replay-retention defaults were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "SDKs", "MCP server", "CLI", "serverless Browser Functions", "Anything API"]
  auth_methods: ["api_key", "byo_keys (Startup and up)"]
  regions_summary: "Cloud-hosted and on-premises deployments are mentioned; region list and terms were not pinned here."
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: null
  free_tier_limits: "$10 one-time credits, 5 concurrent browsers, 15-minute sessions on Free."
  data_portability: "Workflows can be frozen into Browser Functions, but hosted sessions, vaults, personas, and replays are provider-managed."
---

# Notte

## Overview
Notte is a full-stack browser platform for AI agents, recorded here as the hosted cloud service rather than only its open-source components. It provides cloud browser sessions with anti-detection, residential proxies and CAPTCHA solving, plus persona identities, secret vaults, scraping into typed models, serverless Browser Functions with cron scheduling, replays, and MCP/SDK access.

## When to use
- Workflows without an API need dynamic, stateful web automation: account creation, authenticated dashboards, forms, and data collection.
- You need identities (email, phone, credentials), vaulted secrets that are never forwarded to LLMs, and anti-bot handling built in.
- You want to turn a browser workflow into a production API or scheduled serverless function.

## When to avoid
- Local scripted browser control with Puppeteer or Playwright is sufficient and you can operate the browsers yourself.
- SSPL-1.0 terms for the open-source components conflict with how you plan to redistribute them.

## Installation and setup
Install the Notte MCP/browser tooling (or use the SDK/API from the quickstart) and sign up for starter credits:

```bash
pip install notte-mcp
```

## Configuration and usage
Start a cloud session, use personas/vaults for authenticated flows, and package repeatable workflows as Browser Functions:

```bash
# Quickstart: https://docs.notte.cc/quickstart — sessions, scraping, agents/functions, MCP
# Authenticate with a Notte API key from secret storage; vault credentials stay out of LLM prompts
```

## Limitations and trade-offs
- Credits meter sessions ($0.01/hr), functions ($0.05/hr), residential proxies ($10/GB), and LLM tokens; concurrency and session duration scale by plan.
- The repository LICENSE is SSPL-1.0, a source-available copyleft license that is not OSI-approved open source.

## Security and trust
- Store credentials in Notte secret vaults and never forward them to LLMs; scope API/workspace keys by team.
- Review session replays, logs, and history retention against your data policy before running authenticated flows.
- Notte lists SOC 2 Type II, ISO 27001, GDPR, and HIPAA on its site; confirm scope in its trust/security pages.

## Version notes
- `latest_stable: 1.10.35` is the latest GitHub release of the `nottelabs/notte` repository observed 2026-12-15; the hosted service itself rolls continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cloud sessions, functions, personas, vaults, MCP | notte.cc | 2026-12-12 |
| `ev-002` | Free $0, Developer $20/mo, Startup $100/mo credits | notte.cc/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 company page | ycombinator.com/companies/notte | 2026-12-12 |
| `ev-004` | SSPL-1.0 LICENSE | GitHub nottelabs/notte | 2026-12-15 |

**Unknowns:** Enterprise terms, region list, and replay-retention defaults were not pinned here; hosted service and repo releases move independently.
