---
schema_version: 2.0.0
id: tech:sentry
record_revision: 2
kind: cloud_service
name: Sentry
aliases:
  - Sentry.io
  - Sentry Error Monitoring
summary: Application error tracking, distributed tracing, session replay, and release health platform with official SDKs across web, mobile, and backend runtimes.
primary_category: infrastructure-ops
subcategory: observability-telemetry
tags:
  - self-hosted
  - managed-saas
  - free-tier
  - error-tracking
  - observability
  - typescript
  - python
maintainer:
  name: Functional Software, Inc. (Sentry)
  type: company
  url: https://sentry.io
external_ids:
  github_repo: getsentry/sentry
  npm_package: "@sentry/node"
  purl: pkg:npm/%40sentry/node
links:
  official_site: https://sentry.io
  documentation: https://docs.sentry.io
  repository: https://github.com/getsentry/sentry
  changelog: https://github.com/getsentry/sentry/releases
  pricing: https://sentry.io/pricing
  security_advisories: https://sentry.io/security
license:
  spdx: FSL-1.1-ALv2
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Hosted SaaS with a free Developer tier and usage-based event quotas; source-available server (FSL-1.1-ALv2) can be self-hosted via Docker; client SDKs are MIT.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: Free plan for one user and one project with 5,000 errors included.
    - name: Team
      price_usd_month: 29
      summary: $29 per month with unlimited users, 50,000 errors and 5M spans included.
    - name: Business
      price_usd_month: 89
      summary: $89 per month with 90-day insights lookback and advanced telemetry quotas.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for organizations with advanced needs.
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
  - Swift
  - Kotlin
software_status:
  state: active
  replaced_by: null
  note: Server uses calendar releases (26.11.0); JavaScript SDKs are on v11 (@sentry/node 11.21.0) with OpenTelemetry compatibility.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: calver
  latest_stable: 26.11.0
  tracked_majors: [{"major": "11", "status": "current", "released_at": "2026-09-23"}]
  lts: null
fit:
  use_when:
    - statement: You want actionable stack traces with source-map resolution, issue grouping, release regression alerts, and session replay across frontend, mobile, and backend.
      evidence_ids:
        - ev-001
    - statement: You need an OpenTelemetry-friendly error monitor that works out of the box with Next.js, FastAPI, Expo, and Flutter.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You want a lightweight low-resource self-hosted container on a tiny VPS (self-hosted Sentry requires substantial RAM for ClickHouse, Kafka, and Postgres).
      evidence_ids:
        - ev-001
    - statement: You require OSI-approved open-source licensing for the backend server (Sentry server uses FSL-1.1-ALv2).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Unthrottled error storms or high trace sample rates can burn monthly SaaS quotas rapidly without inbound filters and sampling.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:opentelemetry
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Sentry SDKs build on OpenTelemetry spans and accept OTLP trace context.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:posthog
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Often paired with PostHog for product analytics while Sentry specializes in crash diagnostics and source-mapped stack traces.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nextjs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Sentry provides a Next.js SDK for error and performance instrumentation.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: 7.6
  permissions_required:
    - network_access
  trust_notes: "Configure sendDefaultPii: false and server-side data scrubbing rules so auth tokens, cookies, and customer PII are stripped before leaving application hosts."
evidence:
  - id: ev-001
    claim: Sentry 26.11.0 (FSL-1.1-ALv2 server; MIT SDKs including @sentry/node 11.21.0) provides error tracking, tracing, and source-map symbolication.
    source_url: https://docs.sentry.io
    source_tier: tier1_official_primary
    version_scope: 26.x / SDK 11.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Sentry pricing offers a free Developer tier alongside Team, Business, and Enterprise event-based plans.
    source_url: https://sentry.io/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Sentry lists versioned releases and changes.
    source_url: https://github.com/getsentry/sentry/releases
    source_tier: tier1_official_primary
    version_scope: 26.11.0
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Sentry describes the product, its features, and intended use.
    source_url: https://sentry.io
    source_tier: tier1_official_primary
    version_scope: 26.11.0
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Sentry pricing page lists Developer free, Team $29 per month, Business $89 per month, and custom Enterprise.
    source_url: https://sentry.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (11) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40sentry%2Fnode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (11) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40sentry%2Fnode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-api for tech:sentry: npm registry dependencies of @sentry/node@11.27.0: @opentelemetry/api ^1.9.1 (source: https://registry.npmjs.org/%40sentry%2Fnode).'
    source_url: https://registry.npmjs.org/%40sentry%2Fnode
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact self-hosted hardware sizing requirements vary significantly with span ingestion volume and retention days.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles:
    - REST
    - OTLP
    - Webhooks
  auth_methods:
    - dsn_public_key
    - api_token
    - oauth2
  free_tier_limits: Documented free Developer plan with monthly error/span quotas on sentry.io/pricing
  data_portability: Issues exportable via API; self-hostable via getsentry/self-hosted
---

# Sentry

## Overview
Sentry is an application monitoring platform centered on crash reporting, source-mapped stack traces, distributed tracing, and session replay. Its MIT-licensed SDKs cover browsers, Node.js, Python, Go, Rust, iOS, Android, Expo, and Flutter, while the server runs either as a managed SaaS or self-hosted stack.

## When to use
- Any production web, API, or mobile application that needs real-time exception grouping, commit-blame regression tracking, and readable minified stack traces.
- Teams pairing OpenTelemetry traces with developer-friendly error triage.

## When to avoid
- Low-memory single-VM self-hosting setups (full self-hosted Sentry bundles Kafka, ClickHouse, Redis, and PostgreSQL and typically requires 16 GB+ RAM).
- Organizations that forbid source-available FSL-1.1 licenses for self-hosted monitoring infrastructure.

## Installation and setup
```bash
npm install @sentry/node
```

## Configuration and usage
```ts
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  sendDefaultPii: false,
});
```

## Limitations and trade-offs
- Always configure `tracesSampleRate` and spike protection to avoid surprise billing during retry loops or browser extension noise.
- Upload source maps during CI builds (`@sentry/vite-plugin` or `sentry-cli`) and delete public `.map` files from production CDN buckets if source code is proprietary.

## Security and trust
- Disable `sendDefaultPii` unless explicitly approved, and add `beforeSend` scrubbing for authorization headers, session cookies, and secrets.
- Remember that `SENTRY_DSN` is safe for client bundles (ingest-only), whereas `SENTRY_AUTH_TOKEN` (used to upload source maps) must stay strictly in CI secrets.

## Version notes
- Server `26.11.0` (verified 2026-12-01 via GitHub Releases) and `@sentry/node 11.21.0` (verified via npm).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Error tracking, tracing, FSL-1.1-ALv2 server 26.11.0, SDK 11.21.0 | Sentry docs / GitHub / npm | 2026-12-01 |
| `ev-002` | Free Developer plan and event-quota SaaS pricing | Sentry pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact self-hosted hardware sizing requirements vary significantly with span ingestion volume and retention days.
