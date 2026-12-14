---
schema_version: "2.0.0"
id: "tech:statsig"
record_revision: 1
kind: "cloud_service"
name: "Statsig"
aliases: []
summary: "Proprietary cloud experimentation and feature-flag platform combining flags, A/B testing, analytics, and session replay with a free Developer tier and usage-based Pro pricing."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["managed-saas", "feature-flags", "analytics", "api-first", "free-tier"]
maintainer:
  name: "Statsig"
  type: "company"
  url: "https://statsig.com"
links:
  official_site: "https://statsig.com"
  documentation: "https://docs.statsig.com/"
  repository: null
  changelog: null
  pricing: "https://statsig.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium on official pricing: Developer Free (2M events/month), Pro $150/month including 5M events then $0.05/1K overage, Enterprise custom."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Developer"
      price_usd_month: 0
      summary: "Free, no credit card: 2M events/month, unlimited flag & config checks, 50,000 session replays/month."
    - name: "Pro"
      price_usd_month: 150
      summary: "$150/month baseline including 5M events, then $0.05 per 1K additional events; unlimited seats (official pricing page)."
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary hosted platform; service license recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want feature flags plus A/B experimentation, product analytics, and session replay in one hosted platform with a free tier to start."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You require self-hosted/air-gapped flag evaluation, or only minimal flag toggles without experimentation/analytics."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Complete experimentation stack, traded against event-based SaaS billing and a proprietary console/SDK model."
      evidence_ids: ["ev-002", "ev-003"]
relationships:
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted flags-plus-experimentation alternative to LaunchDarkly, centred on metered events rather than contexts/seats."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-003"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scope server keys per environment/project, minimise user attributes and events sent to Statsig, and treat experiment launches like production changes."
evidence:
  - id: "ev-001"
    claim: "Official Statsig site presents an experimentation, feature flags, product analytics, and session replay product platform."
    source_url: "https://statsig.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Statsig pricing lists Developer Free (2M events/month) and Pro at $150/month including 5M events, then $0.05 per 1K events."
    source_url: "https://statsig.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Statsig documentation covers the console, SDKs & APIs, A/B tests, and safe rollouts."
    source_url: "https://docs.statsig.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:statsig: license.spdx (source: https://statsig.com/pricing).'
    source_url: https://statsig.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Enterprise custom pricing and event definitions needed for budgeting were not pinned here; check official Statsig pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "SDKs"]
  auth_methods: ["api_key", "api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Developer Free: 2M events/month, unlimited flag & config checks, 50,000 session replays/month"
  data_portability: "Flags, experiments, and SDK code are portable; event history, audiences, and analytics need re-creation elsewhere"
---

# Statsig

## Overview
Statsig is a proprietary hosted product-development platform combining feature flags, A/B experimentation, product analytics, and session replay behind one console and SDK set. Usage is metered by events: a free Developer tier covers early-stage work, while Pro adds a monthly baseline plus per-event overage.

## When to use
- You want feature flags plus A/B experimentation, product analytics, and session replay in one hosted platform with a free tier to start.

## When to avoid
- You require self-hosted/air-gapped flag evaluation, or only minimal flag toggles without experimentation/analytics.

## Installation and setup
Create a Statsig project, store its keys in secret storage, and install the SDK for your platform:

```bash
npm install statsig-node
```

## Configuration and usage
Initialise with a server key, then check gates/experiments with a user object and a safe default; manage rules in the Statsig console or API:

```js
const { Statsig } = require("statsig-node");
const statsig = new Statsig(process.env.STATSIG_SERVER_KEY);
statsig.initializeSync();
const enabled = statsig.checkGate({ userID: "user-1" }, "new-checkout");
```

## Limitations and trade-offs
- Event-based billing makes instrumentation volume a budget variable; chatty analytics events inflate cost quickly.
- Flag, gate, and experiment semantics are Statsig-specific even where SDK APIs look familiar.

## Security and trust
- Scope server keys per project/environment and never ship them in browsers; keep client keys limited to client-safe use.
- Minimise user attributes sent for targeting/experiments and audit who can launch or edit experiments.

## Version notes
- The hosted platform is `unversioned` here; SDK releases roll per language and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents experimentation, feature flags, product analytics, and session replay. | statsig.com | 2026-12-12 |
| `ev-002` | Official pricing lists Developer Free (2M events/month) and Pro $150/month plus overage. | statsig.com | 2026-12-12 |
| `ev-003` | Official docs cover console, SDKs & APIs, A/B tests, and safe rollouts. | docs.statsig.com | 2026-12-12 |

**Unknowns:** Enterprise custom pricing and event definitions needed for budgeting were not pinned here; check official Statsig pricing.
