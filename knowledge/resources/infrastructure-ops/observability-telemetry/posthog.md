---
schema_version: 2.0.0
id: tech:posthog
record_revision: 3
kind: cloud_service
name: PostHog
aliases:
  - PostHog Analytics
  - posthog-js
summary: Open-source all-in-one product analytics, feature flags, A/B experimentation, session replay, and LLM observability suite backed by ClickHouse.
primary_category: infrastructure-ops
subcategory: observability-telemetry
tags:
  - open-source
  - self-hosted
  - managed-saas
  - free-tier
  - product-analytics
  - feature-flags
  - analytics
  - observability
  - typescript
  - python
  - y-combinator
maintainer:
  name: PostHog, Inc.
  type: company
  url: https://posthog.com
external_ids:
  github_repo: PostHog/posthog
  npm_package: posthog-js
  purl: pkg:npm/posthog-js
  context7_id: /posthog/posthog
links:
  official_site: https://posthog.com
  documentation: https://posthog.com/docs
  repository: https://github.com/PostHog/posthog
  changelog: https://posthog.com/changelog
  pricing: https://posthog.com/pricing
  security_advisories: https://posthog.com/docs/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Generous monthly free tier across events, replays, and feature flag evaluations on US/EU Cloud with usage-based scaling; core codebase is MIT licensed.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free tier with included monthly quotas across products such as 1M analytics events.
    - name: Usage-based Paid
      price_usd_month: null
      summary: Pay only for usage beyond free quotas, billed per product unit with no fixed monthly price stated.
platforms:
  - cloud
  - browser
  - ios
  - android
  - linux
languages:
  - TypeScript
  - JavaScript
  - Python
  - Go
  - Rust
  - Dart
software_status:
  state: active
  replaced_by: null
  note: Unified product engineering platform consolidating analytics, feature flags, experiments, surveys, and session replay.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 1.456.4
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2020-02-20"}]
  lts: null
fit:
  use_when:
    - statement: A product engineering team wants event funnels, retention cohorts, feature flags, A/B tests, and session replays inside one integrated tool with EU/US hosting.
      evidence_ids:
        - ev-001
    - statement: You want transparent SQL (HogQL) access to raw product events and generous free-tier startup pricing.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You want lightweight zero-cookie, privacy-minimal pageview counters only (Plausible or Umami are smaller and simpler).
      evidence_ids:
        - ev-001
    - statement: You need deep low-level backend stack-trace grouping and symbolication (pair with Sentry).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Self-hosting full PostHog (ClickHouse, Kafka, Postgres, Redis) is officially supported only for hobby scale unless your team operates ClickHouse clusters.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:clickhouse
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: PostHog stores analytical events and queries HogQL on ClickHouse.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:sentry
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: "Common production pairing: Sentry for crash monitoring and PostHog for product analytics and feature flags."
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nextjs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: PostHog JavaScript SDK instruments Next.js applications for product analytics.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:dompurify
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:preact
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:web-vitals
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: 3.9
  permissions_required:
    - network_access
  trust_notes: "Mask sensitive form inputs in session replays (`maskAllInputs: true`), respect cookie/GDPR consent rules, and keep personal API keys server-side."
evidence:
  - id: ev-001
    claim: PostHog is an MIT-licensed product analytics, feature flag, replay, and experimentation platform with posthog-js 1.456.4.
    source_url: https://posthog.com/docs
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: PostHog pricing includes monthly free tiers across analytics events, feature flags, and replays with usage-based billing.
    source_url: https://posthog.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for PostHog lists versioned releases and changes.
    source_url: https://posthog.com/changelog
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for PostHog describes the product, its features, and intended use.
    source_url: https://posthog.com
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official PostHog pricing page lists a free tier with included usage quotas and usage-based paid billing per product.
    source_url: https://posthog.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/posthog-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/posthog-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: "Official Y Combinator directory page lists this company in the Winter 2020 batch (Active)."
    source_url: https://www.ycombinator.com/companies/posthog
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:dompurify for tech:posthog: npm registry dependencies of posthog-js@1.458.9: dompurify ^3.5.0 (source: https://registry.npmjs.org/posthog-js).'
    source_url: https://registry.npmjs.org/posthog-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:preact for tech:posthog: npm registry dependencies of posthog-js@1.458.9: preact ^10.29.3 (source: https://registry.npmjs.org/posthog-js).'
    source_url: https://registry.npmjs.org/posthog-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:web-vitals for tech:posthog: npm registry dependencies of posthog-js@1.458.9: web-vitals ^6.2.1 (source: https://registry.npmjs.org/posthog-js).'
    source_url: https://registry.npmjs.org/posthog-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact free monthly event/replay quotas and add-on module prices are subject to pricing updates.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles:
    - REST
    - HogQL
    - Webhooks
  auth_methods:
    - project_api_key
    - personal_api_key
  free_tier_limits: Generous monthly free event, flag, and replay allowances on US/EU Cloud
  data_portability: Batch exports to S3, BigQuery, Snowflake, Postgres, and ClickHouse
---

# PostHog

## Overview
PostHog is an open-source product engineering suite combining event analytics, funnels, retention, feature flags, A/B experimentation, session replay, and HogQL SQL querying on top of ClickHouse. It is offered as US or EU managed cloud with usage-based pricing and can also be self-hosted for hobby/internal deployments.

## When to use
- Startups and product teams consolidating Mixpanel, LaunchDarkly, and FullStory into one developer-friendly platform.
- Teams needing server-side and client-side feature flags evaluated cleanly alongside product conversion metrics.

## When to avoid
- Simple marketing sites needing only cookieless pageview counts (Plausible or Umami avoids SDK weight).
- High-scale self-hosted deployments without dedicated ClickHouse and Kafka operational expertise.

## Installation and setup
```bash
npm install posthog-js
```

## Configuration and usage
```ts
import posthog from "posthog-js";

posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
  api_host: "https://eu.i.posthog.com",
  person_profiles: "identified_only",
});
```

## Limitations and trade-offs
- Browser ad-blockers commonly block default PostHog ingest domains unless routed through a first-party reverse proxy.
- Autocapture collects noisy DOM clicks unless paired with explicit typed custom events and naming conventions.

## Security and trust
- Enable input masking on session replay (`maskAllInputs: true`) so passwords, payment forms, and PII are never recorded.
- Choose EU Cloud hosting when GDPR data residency in Europe is required.

## Version notes
- `posthog-js 1.456.4` (verified 2026-12-01 via npm): active browser SDK release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT product analytics, feature flags, replay, `posthog-js 1.456.4` | PostHog docs / npm | 2026-12-01 |
| `ev-002` | Monthly free tiers and usage-based cloud pricing | PostHog pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact free monthly event/replay quotas and add-on module prices are subject to pricing updates.
