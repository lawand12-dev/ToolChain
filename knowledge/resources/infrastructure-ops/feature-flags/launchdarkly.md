---
schema_version: "2.0.0"
id: "tech:launchdarkly"
record_revision: 2
kind: "cloud_service"
name: "LaunchDarkly"
aliases: []
summary: "Hosted feature management platform delivering targeting rules, percentage rollouts, experiments, and flag analytics to server and client SDKs with streaming updates."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["managed-saas", "feature-flags", "analytics", "api-first"]
maintainer:
  name: "LaunchDarkly"
  type: "company"
  url: "https://launchdarkly.com"
links:
  official_site: "https://launchdarkly.com"
  documentation: "https://launchdarkly.com/docs/"
  repository: null
  changelog: null
  pricing: "https://launchdarkly.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS priced by contexts, seats, and product add-ons; current prices belong on official LaunchDarkly pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: '$0/mo forever, no credit card: unlimited seats/flags; free each month incl. 5 service connections, 1K client-side MAU, 5K AI runs, 5K session replays/errors, 10M trace spans/log lines'
    - name: Foundation
      price_usd_month: null
      summary: 'Pay-as-you-go, $0 base: all Developer plus approval requests, unlimited projects/envs; past free amounts $10/service connection/mo billed yearly ($12 monthly), $8.33/1K MAU yearly ($10 monthly)'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing / contact sales: all Foundation plus SCIM/IdP sync, custom roles + unlimited audit history, required approvals/workflows, bulk targeting, CSM + premium support; volume discounts in contract'
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; LaunchDarkly SDKs are open source, but the service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need production feature flags with targeting, percentage rollouts, prerequisites, experimentation, and streaming updates behind a hosted UI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require self-hosted/air-gapped flag evaluation with no vendor streaming connection, or only trivial static config toggles."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Complete flag lifecycle and experimentation tooling, traded against per-context SaaS billing and provider-specific SDK/targeting models."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:datadog
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-004"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["sdk_key", "api_token", "outbound_network"]
  trust_notes: "Server SDK keys can read all flags in an environment: scope keys per environment/app, keep mobile/browser keys client-safe, and audit flag changes like production config."
evidence:
  - id: "ev-001"
    claim: "Official LaunchDarkly site describes its feature management platform; specific current pricing is not pinned in this entry."
    source_url: "https://launchdarkly.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official LaunchDarkly documentation covers server/client SDKs, targeting, rollouts, experiments, streaming, and the REST API."
    source_url: "https://launchdarkly.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:launchdarkly: pricing.tiers (source: https://launchdarkly.com/pricing/).'
    source_url: https://launchdarkly.com/pricing/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship integrates_with tech:datadog for tech:launchdarkly: Official LaunchDarkly Datadog docs: "This topic explains the LaunchDarkly Datadog integrations available, including events, the Datadog dashboard widget, triggers, and…'
    source_url: https://launchdarkly.com/docs/integrations/datadog
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current context allowances and prices change over time; check official LaunchDarkly pricing before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "streaming API", "server and client SDKs"]
  auth_methods: ["sdk_key", "api_token", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Flag definitions are API-exportable; targeting models, experiments, segments, and analytics history need re-creation elsewhere"
---

# LaunchDarkly

## Overview
LaunchDarkly is a proprietary hosted feature management platform: flags are defined in its UI/API with targeting rules, percentage rollouts, prerequisites, and experiments, then delivered in real time over a streaming connection to server and client SDKs. Applications evaluate flags locally per user/context and stream exposure analytics back. Its SDKs are open source; the platform is not.

## When to use
- You need production feature flags with targeting, percentage rollouts, prerequisites, experimentation, and streaming updates behind a hosted UI.

## When to avoid
- You require self-hosted/air-gapped flag evaluation with no vendor streaming connection, or only trivial static config toggles.

## Installation and setup
Install the SDK for your platform (server SDKs shown here in Node.js), set the environment SDK key from secret storage, and wait for initialisation before evaluating:

```bash
npm install @launchdarkly/node-server-sdk
```

## Configuration and usage
Evaluate with a context and a safe default; the SDK keeps values current via streaming without polling:

```js
const LD = require("@launchdarkly/node-server-sdk");
const client = LD.init(process.env.LD_SDK_KEY);
await client.waitForInitialization();
const enabled = await client.variation("new-checkout", { key: "user-1" }, false);
```

## Limitations and trade-offs
- Context-based billing rewards disciplined identity modelling; anonymous/context explosions inflate cost fast.
- Flag/targeting semantics are LaunchDarkly-specific — OpenFeature abstracts evaluation, not your flag catalogue.

## Security and trust
- Server keys read every flag in the environment: scope by environment, rotate on staff changes, and never ship them in browsers.
- Treat flag flips as production changes: approvals, audit trails, and kill-switch defaults belong in your process.

## Version notes
- The hosted platform is `unversioned` here; SDK releases roll per language and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official LaunchDarkly site describes its feature management platform; specific current pricing is not pinned in this entry. | launchdarkly.com | 2026-12-11 |
| `ev-002` | Official LaunchDarkly documentation covers server/client SDKs, targeting, rollouts, experiments, streaming, and the REST API. | launchdarkly.com | 2026-12-11 |

**Unknowns:** Exact current context allowances and prices change over time; check official LaunchDarkly pricing before budgeting.
