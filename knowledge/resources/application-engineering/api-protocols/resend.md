---
schema_version: 2.0.0
id: tech:resend
record_revision: 2
kind: cloud_service
name: Resend
aliases:
  - Resend Email API
summary: Developer-focused transactional and broadcast email delivery API with TypeScript/React Email templates, webhooks, and domain DKIM/SPF verification.
primary_category: application-engineering
subcategory: api-protocols
tags:
  - managed-saas
  - free-tier
  - api-first
  - email
  - typescript
  - react
  - edge-compatible
  - y-combinator
maintainer:
  name: Resend (Plus Five Five, Inc.)
  type: company
  url: https://resend.com
external_ids:
  github_repo: resend/resend-node
  npm_package: resend
  purl: pkg:npm/resend
  context7_id: /resend/resend-node
links:
  official_site: https://resend.com
  documentation: https://resend.com/docs
  repository: https://github.com/resend/resend-node
  changelog: https://resend.com/changelog
  pricing: https://resend.com/pricing
  security_advisories: https://resend.com/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Hosted email API with a free monthly quota and tiered volume plans; official SDKs and React Email are MIT licensed.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 3,000 emails per month, 3 domains, 30-day data retention.
    - name: Pro
      price_usd_month: 20
      summary: $20 per month with 50,000 emails per month and extra emails $0.90 per 1,000.
    - name: Scale
      price_usd_month: 90
      summary: $90 per month with 100,000 emails per month and dedicated Slack channel.
    - name: Enterprise
      price_usd_month: null
      summary: Custom limits set in contract for large senders.
platforms:
  - cloud
  - edge
  - linux
  - macos
  - windows
languages:
  - TypeScript
  - JavaScript
  - Python
  - Go
  - Rust
software_status:
  state: active
  replaced_by: null
  note: Actively maintained developer email API with native fetch SDKs compatible with edge runtimes.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 6.41.0
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2025-08-07"}]
  lts: null
fit:
  use_when:
    - statement: A TypeScript or Next.js product needs fast transactional email delivery (auth codes, receipts, invites) paired with React Email templates.
      evidence_ids:
        - ev-001
    - statement: You want an HTTP-first email SDK that runs cleanly in serverless and edge runtimes without legacy SMTP sockets.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You send millions of low-margin bulk messages per month where raw AWS SES infrastructure pricing is significantly cheaper.
      evidence_ids:
        - ev-002
    - statement: Regulatory compliance requires self-hosted on-premises SMTP relays with zero third-party mail routing.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Higher per-email unit cost at extreme volume compared to raw AWS SES in exchange for developer ergonomics and delivery tooling.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:nextjs
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Common transactional email provider for Next.js Route Handlers and Server Actions.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nodejs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Resend provides an official Node.js SDK for sending email from server applications.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:cloudflare-workers
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Resend HTTP API can be called with fetch from Cloudflare Workers edge applications.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - network_access
    - api_secret_key
  trust_notes: Scope API keys to sending-only permissions per domain, enforce DKIM/SPF/DMARC DNS records, and verify Svix webhook signatures.
evidence:
  - id: ev-001
    claim: Resend provides a REST API and MIT-licensed Node SDK (resend 6.41.0) supporting React Email templates and webhooks.
    source_url: https://resend.com/docs
    source_tier: tier1_official_primary
    version_scope: 6.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Resend pricing page documents a free monthly send tier and paid volume plans.
    source_url: https://resend.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Resend lists versioned releases and changes.
    source_url: https://resend.com/changelog
    source_tier: tier1_official_primary
    version_scope: 6.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Resend describes the product, its features, and intended use.
    source_url: https://resend.com
    source_tier: tier1_official_primary
    version_scope: 6.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Resend pricing page lists Free, Pro at $20 per month, Scale at $90 per month, and custom Enterprise limits.
    source_url: https://resend.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/resend
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/resend
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: "Official Y Combinator directory page lists this company in the Winter 2023 batch (Active)."
    source_url: https://www.ycombinator.com/companies/resend
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact free-tier daily rate caps and dedicated IP minimum volume thresholds are subject to pricing updates.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
    - SMTP
    - Webhooks
  auth_methods:
    - api_key
  free_tier_limits: Documented free monthly send quota on resend.com/pricing
  data_portability: Standard email templates and contact audiences exportable via API; underlying sending infrastructure is managed
---

# Resend

## Overview
Resend is a developer-oriented email delivery API for transactional and audience emails. It exposes a clean HTTP API and fetch-based SDKs across Node.js, Python, Go, and Rust, pairing naturally with React Email for version-controlled, type-safe email templates.

## When to use
- Web and SaaS apps sending authentication links, verification codes, billing notices, and onboarding emails from serverless or edge functions.
- Teams already using React/TypeScript who want component-based email templates instead of hand-coded inline HTML tables.

## When to avoid
- Very high-volume bulk senders optimizing strictly for lowest cost per 100,000 messages (AWS SES or Postmark may fit better).
- Air-gapped or self-hosted deployments that forbid cloud email relays.

## Installation and setup
```bash
npm install resend
```

## Configuration and usage
```ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "no-reply@example.com",
  to: "user@example.com",
  subject: "Verify your account",
  html: "<p>Your verification code is ready.</p>",
});
```

## Limitations and trade-offs
- Domain verification (DKIM and SPF DNS records) is required before sending to external recipients in production.
- Delivery events (bounces, complaints) arrive asynchronously via webhooks and should be persisted to suppress repeat bounces.

## Security and trust
- Create restricted sending-only API keys scoped to specific domains rather than full-access admin keys.
- Pass an `Idempotency-Key` header on transactional sends triggered by background jobs or webhook retries to avoid duplicate emails.

## Version notes
- `resend 6.41.0` (verified 2026-12-01 via npm): active v6 TypeScript/Node SDK.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | REST email API and `resend 6.41.0` MIT SDK | Resend docs / npm | 2026-12-01 |
| `ev-002` | Freemium monthly send quota and paid tiers | Resend pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact free-tier daily rate caps and dedicated IP minimum volume thresholds are subject to pricing updates.
