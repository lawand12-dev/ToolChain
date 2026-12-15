---
schema_version: "2.0.0"
id: "tech:growthbook"
record_revision: 3
kind: "cloud_service"
name: "GrowthBook"
aliases: []
summary: "Open-core feature-flagging and experimentation platform providing flags, A/B tests, targeting, and analytics via cloud or self-hosted deployment with multi-language SDKs."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["managed-saas", "self-hosted", "feature-flags", "analytics", "api-first"]
maintainer:
  name: "GrowthBook"
  type: "company"
  url: "https://www.growthbook.io/"
external_ids:
  github_repo: "growthbook/growthbook"
links:
  official_site: "https://www.growthbook.io/"
  documentation: "https://docs.growthbook.io/"
  repository: "https://github.com/growthbook/growthbook"
  changelog: "https://github.com/growthbook/growthbook/releases"
  pricing: "https://www.growthbook.io/pricing"
  security_advisories: "https://github.com/growthbook/growthbook/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed open-core project free to self-host; GrowthBook Cloud tiers are separate commercial offerings with their own pricing."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: Free cloud plan; up to 3 users and 1 project, with unlimited feature flags, experiments, and traffic.
    - name: Pro
      price_usd_month: 40
      summary: $40 per seat per month; up to 30 users and 3 projects, with unlimited feature flags, experiments, and traffic.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing tailored to scale and licensing requirements; cloud and self-hosted options with enterprise features and support.
    - name: Open Source
      price_usd_month: 0
      summary: Free self-hosted plan; unlimited users, 1 project, and unlimited feature flags, experiments, and traffic.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT-licensed open-core repository plus commercial cloud tiers; this cloud_service entry covers the hosted/self-hosted platform product, not just the SDKs."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 5.2.1
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want feature flags plus built-in A/B experimentation and analytics, either on GrowthBook Cloud or self-hosted from the MIT open core."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need only a minimal vendor-neutral flag evaluator (flagd/OpenFeature), or experimentation statistics owned by your warehouse/BI stack."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Flags + experimentation in one open-core platform, traded against operating its app/database/analytics stack if self-hosting, or SaaS terms if on cloud."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-core flags/experimentation alternative to LaunchDarkly SaaS, with self-hosting available from the MIT repository."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:posthog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Flags/experimentation-centred alternative to PostHog when product analytics are secondary to controlled experiments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:flagsmith"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "GrowthBook and Flagsmith are both open-source feature-flag platforms with self-hosting options."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "GrowthBook API keys and experimentation data cross service boundaries: scope keys per project/environment, keep attributes minimised, and review targeting rules that expose features widely."
evidence:
  - id: "ev-001"
    claim: "The growthbook/growthbook repository LICENSE is the MIT License text."
    source_url: "https://github.com/growthbook/growthbook/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official GrowthBook documentation covers feature flags, targeting, experiments, SDKs, self-hosting, and cloud configuration."
    source_url: "https://docs.growthbook.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official growthbook/growthbook release v5.2.1 publishes GrowthBook 5.2.1."
    source_url: "https://github.com/growthbook/growthbook/releases/tag/v5.2.1"
    source_tier: "tier1_official_primary"
    version_scope: "5.2.1"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:growthbook: pricing.tiers (source: https://www.growthbook.io/pricing).'
    source_url: https://www.growthbook.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current cloud plan limits/prices change over time; check official GrowthBook pricing before budgeting. Self-hosted version pinning should track growthbook/growthbook releases."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "SDKs", "JS/TS-first"]
  auth_methods: ["api_key", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Flags, experiments, and SDK code are portable; projects, audiences, exposure history, and warehouse connections need re-creation"
---

# GrowthBook

## Overview
GrowthBook is the MIT-licensed open-core feature-flagging and experimentation platform: flags with targeting rules,
built-in A/B tests and statistical analysis, and SDKs for many languages — usable as GrowthBook Cloud (SaaS) or
self-hosted from the same repository. It combines LaunchDarkly-style flags with experimentation tooling in one system,
classified here as a cloud service because the hosted product is the primary offering.

## When to use
- You want feature flags plus built-in A/B experimentation and analytics, either on GrowthBook Cloud or self-hosted from the MIT open core.

## When to avoid
- You need only a minimal vendor-neutral flag evaluator (flagd/OpenFeature), or experimentation statistics owned by your warehouse/BI stack.

## Installation and setup
Use GrowthBook Cloud (create project + API key) or self-host with Docker per official docs, then install an SDK in
your app:

```bash
npm install @growthbook/growthbook
# or self-host: docker compose up (official growthbook/growthbook compose)
```

## Configuration and usage
Evaluate flags in app code with user attributes; manage flags/experiments in the GrowthBook UI/API:

```ts
import { GrowthBook } from "@growthbook/growthbook";
const gb = new GrowthBook({ attributes: { id: user.id, groups: user.groups } });
await gb.loadFeatures();
const enabled = gb.isOn("new-checkout");
```

## Limitations and trade-offs
- Experimentation quality depends on exposure/assignment discipline and sample sizes; the UI cannot rescue underpowered or contaminated tests.
- Self-hosting means operating the web app, database, and any warehouse/stats integrations yourself.

## Security and trust
- Scope API keys per project/environment and minimise attributes sent to flags/experiments (they often contain user identifiers).
- Treat flag/experiment changes as production deploys: use environments, approvals where available, and audit who changed targeting.

## Version notes
- The hosted cloud rolls continuously (`unversioned` here); the open-core repository follows its own releases — check growthbook/growthbook releases before self-hosting/pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The growthbook/growthbook repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official GrowthBook documentation covers feature flags, targeting, experiments, SDKs, self-hosting, and cloud configuration. | docs.growthbook.io | 2026-12-11 |

**Unknowns:** Exact current cloud plan limits/prices change over time; check official GrowthBook pricing before budgeting. Self-hosted version pinning should track growthbook/growthbook releases.
