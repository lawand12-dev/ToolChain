---
schema_version: "2.0.0"
id: "tech:unleash"
record_revision: 2
kind: "cloud_service"
name: "Unleash"
aliases: []
summary: "Open-source (AGPL-3.0) feature-flag platform with hosted Enterprise cloud, self-hosting, SDK sync, and SaaS pricing starting at $75/seat/month on Pay-As-You-Go."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["managed-saas", "self-hosted", "open-source", "feature-flags", "api-first", "free-tier"]
maintainer:
  name: "Unleash"
  type: "company"
  url: "https://www.getunleash.io"
external_ids:
  github_repo: "Unleash/Unleash"
links:
  official_site: "https://www.getunleash.io"
  documentation: "https://docs.getunleash.io/"
  repository: "https://github.com/Unleash/Unleash"
  changelog: "https://github.com/Unleash/Unleash/releases"
  pricing: "https://www.getunleash.io/pricing"
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "AGPL-3.0 open source is free to self-host; Enterprise Pay-As-You-Go hosted/self-hosted is $75/seat/month with a 5-seat minimum for self-hosting."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Open Source (self-hosted)"
      price_usd_month: 0
      summary: "AGPL-3.0 self-hosted from Unleash/Unleash; you operate the server and database."
    - name: "Enterprise Pay-As-You-Go"
      price_usd_month: 75
      summary: "$75/seat/month billed monthly by credit card; cloud includes 53M API requests/month, then $5 per million."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "AGPL-3.0 open-source server plus commercial Enterprise tiers; this entry covers the hosted/self-hosted platform product."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.4.0"
  lts: null
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2023-04-25'
    - major: '5'
      status: unknown
      released_at: '2023-04-26'
    - major: '6'
      status: unknown
      released_at: '2024-06-06'
    - major: '7'
      status: unknown
      released_at: '2025-06-11'
    - major: '8'
      status: current
      released_at: '2026-06-09'
fit:
  use_when:
    - statement: "You want open-source feature flags with SDK sync, either self-hosted under AGPL-3.0 or on hosted Enterprise cloud."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "Your license policy cannot accept AGPL-3.0 obligations for the server, or you need only a vendor-neutral evaluator."
      evidence_ids: ["ev-001", "ev-003"]
  tradeoffs:
    - statement: "Open-core flags with a working self-host path, traded against AGPL terms and per-seat Enterprise SaaS pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source/self-hostable feature-flag alternative to LaunchDarkly SaaS, with Enterprise cloud as the hosted option."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-003"]
  - target_id: "tech:unleash-client"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Unleash server syncs flag state to SDK clients such as the Node unleash-client record."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:growthbook"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are feature-flag platforms with self-hostable open-source options; Unleash centers on feature-flag management and SDKs, while GrowthBook combines feature flags with experimentation and product analytics."
    status: "conditional"
    evidence_ids: ["ev-003", "ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scope admin/API tokens per project and environment, keep client tokens limited to proxy/client-safe scopes, and audit strategy changes like production config."
evidence:
  - id: "ev-001"
    claim: "The Unleash/Unleash repository LICENSE is the GNU Affero General Public License version 3 text."
    source_url: "https://github.com/Unleash/Unleash/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Unleash pricing lists Enterprise Pay-As-You-Go at $75/seat/month, 5-seat minimum for self-hosted, cloud including 53M API requests/month then $5 per million."
    source_url: "https://www.getunleash.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Unleash documentation provides feature-flag guides, SDKs, and API reference."
    source_url: "https://docs.getunleash.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases page latest release was v8.4.0 when accessed on 2026-12-12."
    source_url: "https://github.com/Unleash/Unleash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.4.0"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official Unleash/Unleash releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/Unleash/Unleash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Unleash/Unleash releases page lists versioned releases with their publication dates."
    source_url: "https://github.com/Unleash/Unleash/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official GrowthBook site presents Experimentation and Feature Flags as platform products and describes an open source self-hosted option."
    source_url: "https://www.growthbook.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Annual Enterprise contract pricing beyond Pay-As-You-Go was not pinned here; check official Unleash pricing."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "SDKs"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Open Source self-hosted under AGPL-3.0; Enterprise offers a 14-day trial"
  data_portability: "Flag strategies and projects are API-exportable; metrics/history and Enterprise features need re-creation elsewhere"
---

# Unleash

## Overview
Unleash is an open-source (AGPL-3.0) feature-flag platform: activation strategies are defined centrally and synchronised to SDK clients in your applications. It runs self-hosted from the Unleash/Unleash repository or as hosted Enterprise cloud, classified here as a cloud service because the hosted product is a primary offering.

## When to use
- You want open-source feature flags with SDK sync, either self-hosted under AGPL-3.0 or on hosted Enterprise cloud.

## When to avoid
- Your license policy cannot accept AGPL-3.0 obligations for the server, or you need only a vendor-neutral evaluator.

## Installation and setup
Use Unleash Cloud/Enterprise (create a project and token) or self-host with Docker per official docs, then install an SDK:

```bash
npm install unleash-client
```

## Configuration and usage
SDKs poll/sync flag state from the server and evaluate activation strategies locally with the project context; manage strategies in the Unleash UI or API:

```js
const { initialize } = require("unleash-client");
const unleash = await initialize({ url: process.env.UNLEASH_URL, appName: "my-app", customHeaders: { Authorization: process.env.UNLEASH_CLIENT_TOKEN } });
const enabled = unleash.isEnabled("new-checkout");
```

## Limitations and trade-offs
- AGPL-3.0 obligations attach to the server component; check how your deployment model interacts with them.
- Enterprise pricing is per seat, so admin-heavy teams should model seat counts before committing.

## Security and trust
- Scope tokens per project/environment; client tokens should only read the flags their application needs.
- Treat strategy changes as production deploys and audit who can create or approve them.

## Version notes
- Self-hosted releases are pinned here at `8.4.0` from the GitHub releases page (accessed 2026-12-12); hosted Enterprise rolls separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Unleash/Unleash LICENSE is the AGPL version 3 text. | github.com | 2026-12-12 |
| `ev-002` | Official pricing lists Enterprise Pay-As-You-Go $75/seat/month, 53M cloud requests included. | getunleash.io | 2026-12-12 |
| `ev-003` | Official docs provide feature-flag guides, SDKs, and API reference. | docs.getunleash.io | 2026-12-12 |
| `ev-004` | GitHub releases latest was v8.4.0 when accessed. | github.com | 2026-12-12 |

**Unknowns:** Annual Enterprise contract pricing beyond Pay-As-You-Go was not pinned here; check official Unleash pricing.
