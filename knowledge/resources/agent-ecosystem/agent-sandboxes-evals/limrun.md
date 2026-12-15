---
schema_version: "2.0.0"
id: "tech:limrun"
record_revision: 3
kind: "cloud_service"
name: "Limrun"
aliases: []
summary: "Serverless cloud compute for agents to build and test native apps on warm iOS, Android, macOS, and Windows machines, simulators, and emulators via CLI, API, and MCP."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "free-tier", "api-first", "mcp", "y-combinator"]
maintainer:
  name: "Limrun"
  type: "company"
  url: "https://limrun.com"
links:
  official_site: "https://limrun.com"
  documentation: "https://docs.limrun.com"
  repository: https://github.com/api-evangelist/limrun
  changelog: null
  pricing: "https://limrun.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Per-minute usage pricing with a one-time free grant; paid plans include monthly usage and annual billing saves 20%, with per-product overage rates."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Trial"
      price_usd_month: 0
      summary: "$0/month, 2,000 free minutes one-time across every service; optional overage after confirming payment."
    - name: "Entry"
      price_usd_month: 20
      summary: "$20/month ($16/month equivalent annual), $20/month included usage ($16 annual), for small projects and occasional builds."
    - name: "Individual"
      price_usd_month: 200
      summary: "$200/month ($160/month equivalent annual), $200/month included usage ($160 annual)."
    - name: "Company"
      price_usd_month: null
      summary: "Custom pricing and usage rates; adds audit logs, SSO+SCIM, SOC 2 Type II report, and dedicated node pools."
platforms: ["cloud", "ios", "android", "macos", "windows", "linux"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; no pinned service version is recorded here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "An agent must build (Xcode/Gradle/Bazel) and self-verify mobile/native apps on simulators, emulators, or macOS/Windows VMs."
      evidence_ids: ["ev-001"]
    - statement: "You want agents to test apps and return browser previews, PR videos, or device installs without local Mac/Windows hardware."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Workloads are plain web/CI builds that do not need native simulators, emulators, or device VMs."
      evidence_ids: ["ev-001"]
    - statement: "Builds must run on your own hardware with no cloud machines in the loop."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Warm native build/test machines with streaming logs, traded against per-minute runtime/build rates that differ by platform and warm/active state."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:revyl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Limrun provides serverless iOS, Android, macOS and Windows machines for agents to build and test native apps, while Revyl provides cloud devices and builds for iOS, Android, web and macOS testing."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:e2b"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide remote compute environments for agents and developers; Limrun offers full device operating-system machines while E2B offers code-execution sandboxes."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:modal"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are serverless compute platforms; Limrun provides complete mobile and desktop OS machines while Modal runs Python functions and containers on demand."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "signing_credentials", "outbound_https"]
  trust_notes: "Save signing keys/tokens as named Limrun secrets rather than in repos, scope agent access to needed devices, and note the agent streams screen/log data to the cloud during runs."
evidence:
  - id: "ev-001"
    claim: "Official Limrun site describes serverless compute letting an agent pick iOS, Android, Windows, macOS, or Linux for remote builds, simulator feedback, and review links; also lists docs, MCP, CLI, and OpenAPI."
    source_url: "https://limrun.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Trial $0 with 2,000 one-time minutes, Entry $20/month, Individual $200/month, and Company custom, with per-minute product rates."
    source_url: "https://limrun.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Limrun in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/limrun"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Limrun documentation covers building and testing mobile applications on cloud machines."
    source_url: "https://docs.limrun.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Limrun pricing page lists commercial plans for its serverless cloud machines."
    source_url: "https://limrun.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted service license recorded as unknown per record policy; proprietary terms were not evaluated."
  - "Exact CLI/API auth token scopes were not pinned here beyond the official auth guide; check docs.limrun.com before automating."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API (OpenAPI)", "hosted MCP server", "CLI"]
  auth_methods: ["api_token", "sso (Company)"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II (Company plan)"]
  sla_uptime: null
  free_tier_limits: "2,000 free minutes one-time across every service on Trial."
  data_portability: "Source, snapshots, recordings, and logs are portable via your repo/downloads; hosted machines, secrets store, and session recordings are provider-managed."
---

# Limrun

## Overview
Limrun is serverless compute for agents building native apps: the agent stays in its own sandbox while builds run on warm cloud machines (Xcode, Gradle, Bazel) with logs streamed back, then the agent runs the result on an iOS simulator, Android emulator, macOS VM, or Windows VM and checks it itself via element trees or test frameworks (Appium, Maestro, Detox). Agents drive it through an MCP server, CLI (`lim`), REST/OpenAPI, and agent skills; humans review via browser preview links, PR videos, or installing the build on a phone over USB.

## When to use
- An agent must build (Xcode/Gradle/Bazel) and self-verify mobile/native apps on simulators, emulators, or macOS/Windows VMs.
- You want agents to test apps and return browser previews, PR videos, or device installs without local Mac/Windows hardware.

## When to avoid
- Workloads are plain web/CI builds that do not need native simulators, emulators, or device VMs.
- Builds must run on your own hardware with no cloud machines in the loop.

## Installation and setup
Install the CLI, or connect the MCP server / API per the official docs, and sign up for the free Trial grant:

```bash
npm install -g lim
# or: brew install limrun-inc/tap/lim
```

## Configuration and usage
Your agent creates a device, runs builds/tests on it (warm caches persist between runs, disk snapshots restart from a prior build), reads screen/logs, and deletes the device when done. Rate example from pricing: iOS simulator runtime draws $0.08/min from monthly included usage, with cheaper warm-build rates; annual plans draw 20% less.

## Limitations and trade-offs
- Per-minute rates vary by product and active/warm state, so long simulator sessions cost materially more than warm builds.
- First builds/cache misses can start cold; the homepage illustrative timings assume compatible snapshots already exist.

## Security and trust
- Save signing keys/tokens as named Limrun secrets rather than in repos, scope agent access to needed devices, and note the agent streams screen/log data to the cloud during runs.
- Audit logs, SSO+SCIM, and the SOC 2 Type II report are Company-plan items per pricing.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Serverless native build/test compute for agents; MCP, CLI, OpenAPI | limrun.com | 2026-12-12 |
| `ev-002` | Trial $0/2,000 min, Entry $20, Individual $200, Company custom; per-minute rates | limrun.com/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/limrun | 2026-12-12 |

**Unknowns:** Hosted service license recorded as unknown per record policy. Exact CLI/API auth token scopes were not pinned here beyond the official auth guide; check docs.limrun.com before automating.
