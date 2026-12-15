---
schema_version: "2.0.0"
id: "tech:flagsmith"
record_revision: 2
kind: "cloud_service"
name: "Flagsmith"
aliases: []
summary: "Open-source feature-flag and remote-config platform with hosted SaaS, self-hosting from the BSD-3-Clause Flagsmith/flagsmith repository, and server/client SDKs."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["managed-saas", "self-hosted", "feature-flags", "api-first", "free-tier"]
maintainer:
  name: "Flagsmith"
  type: "company"
  url: "https://www.flagsmith.com"
external_ids:
  github_repo: "Flagsmith/flagsmith"
links:
  official_site: "https://www.flagsmith.com"
  documentation: "https://docs.flagsmith.com/"
  repository: "https://github.com/Flagsmith/flagsmith"
  changelog: "https://github.com/Flagsmith/flagsmith/releases"
  pricing: "https://www.flagsmith.com/pricing"
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium SaaS: Free plan listed at 50,000 requests/month; a paid plan is listed at $50/member/month billed yearly; additional API calls start at $50 per million."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "Up to 50,000 requests/month, 1 team member, unlimited feature flags (official pricing page accessed 2026-12-12)."
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "BSD-3-Clause open-source repository plus hosted cloud; this entry covers the hosted/self-hosted platform, not only the SDKs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.299.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2024-03-08"
fit:
  use_when:
    - statement: "You need feature flags and remote config across web, mobile, and server apps, either hosted or self-hosted from the open-source repository."
      evidence_ids: ["ev-003"]
  avoid_when:
    - statement: "You need only a minimal vendor-neutral flag evaluator (OpenFeature/flagd), or experimentation-first tooling rather than flag delivery."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "BSD-3-Clause self-hosting avoids SaaS lock-in, traded against operating the Flagsmith service and database yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source/self-hostable feature-flag and remote-config alternative to LaunchDarkly SaaS."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:openfeature"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flagsmith OpenFeature page presents Flagsmith as an OpenFeature provider."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flagsmith self-hosting documentation provides a Docker hosting guide using docker-compose.yml from the Flagsmith repository."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scope environment API keys per environment/app, keep client-side keys environment-safe, and audit flag changes like production config changes."
evidence:
  - id: "ev-001"
    claim: "The Flagsmith/flagsmith repository LICENSE.md is the BSD 3-clause license text (Copyright Bullet Train Ltd, 2024)."
    source_url: "https://github.com/Flagsmith/flagsmith/blob/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Flagsmith pricing lists a Free plan (50,000 requests/month, 1 team member) and $50/member/month billed yearly on a paid plan; extra API calls start at $50 per million."
    source_url: "https://www.flagsmith.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Flagsmith documentation covers managing feature flags and remote config across web, mobile, and server-side apps with SDKs."
    source_url: "https://docs.flagsmith.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases page latest release was v2.299.0 when accessed on 2026-12-12."
    source_url: "https://github.com/Flagsmith/flagsmith/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.299.0"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official Flagsmith/flagsmith releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/Flagsmith/flagsmith/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Flagsmith OpenFeature page states Flagsmith is a founding member of the OpenFeature ecosystem and presents Flagsmith as an OpenFeature provider."
    source_url: "https://www.flagsmith.com/openfeature/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Flagsmith Docker hosting guide covers self-hosting Flagsmith with Docker and a docker-compose.yml fetched from the Flagsmith repository."
    source_url: "https://docs.flagsmith.com/deployment-self-hosting/hosting-guides/docker"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The Start-Up plan's own monthly price was not shown in the fetched pricing text; only the $50/member/month yearly figure was pinned."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "SDKs"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free plan: 50,000 requests/month, 1 team member, unlimited feature flags"
  data_portability: "Flag definitions and targeting are API-exportable; organisation/project history needs re-creation elsewhere"
---

# Flagsmith

## Overview
Flagsmith is an open-source (BSD-3-Clause) feature-flag and remote-config platform: flags are defined centrally and delivered to web, mobile, and server-side SDKs. It can be run as Flagsmith's hosted SaaS or self-hosted from the Flagsmith/flagsmith repository, classified here as a cloud service because the hosted platform is a primary offering.

## When to use
- You need feature flags and remote config across web, mobile, and server apps, either hosted or self-hosted from the open-source repository.

## When to avoid
- You need only a minimal vendor-neutral flag evaluator (OpenFeature/flagd), or experimentation-first tooling rather than flag delivery.

## Installation and setup
Create a project/environment in Flagsmith Cloud (or self-host from the repository), copy an environment API key into secret storage, and install the SDK for your platform:

```bash
npm install flagsmith-nodejs
```

## Configuration and usage
Applications fetch flag values from their environment key and evaluate them with a safe default; manage flags in the Flagsmith UI or API:

```js
const Flagsmith = require("flagsmith-nodejs").default;
const flagsmith = new Flagsmith({ environmentKey: process.env.FLAGSMITH_ENV_KEY });
const flags = await flagsmith.getEnvironmentFlags();
const enabled = flags.isFeatureEnabled("new-checkout");
```

## Limitations and trade-offs
- Request-based SaaS limits reward disciplined SDK polling/streaming choices; noisy environments burn the monthly allowance.
- Self-hosting means operating the API service, its database, and upgrades yourself.

## Security and trust
- Scope API keys per environment and rotate them on staff changes; never reuse a server key in browsers.
- Treat flag flips as production changes: review targeting changes and keep safe defaults in application code.

## Version notes
- Self-hosted releases are pinned here at `2.299.0` from the GitHub releases page (accessed 2026-12-12); the hosted cloud rolls separately and is not pinned by this number.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Flagsmith/flagsmith LICENSE.md is the BSD 3-clause license text. | github.com | 2026-12-12 |
| `ev-002` | Official pricing lists Free (50,000 requests/month) and $50/member/month yearly on a paid plan. | flagsmith.com | 2026-12-12 |
| `ev-003` | Official docs cover feature flags and remote config across web, mobile, and server apps. | docs.flagsmith.com | 2026-12-12 |
| `ev-004` | GitHub releases latest was v2.299.0 when accessed. | github.com | 2026-12-12 |

**Unknowns:** The Start-Up plan's own monthly price was not shown in the fetched pricing text; only the $50/member/month yearly figure was pinned.
