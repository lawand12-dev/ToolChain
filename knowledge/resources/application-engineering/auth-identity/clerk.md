---
schema_version: 2.0.0
id: tech:clerk
record_revision: 1
kind: cloud_service
name: Clerk
aliases:
  - Clerk Auth
summary: Managed authentication and user-management platform offering drop-in UI components, B2B organizations, MFA, SSO, and Next.js/React/Express SDKs.
primary_category: application-engineering
subcategory: auth-identity
tags:
  - managed-saas
  - auth
  - typescript
  - react
  - api-first
  - free-tier
maintainer:
  name: Clerk, Inc.
  type: company
  url: https://clerk.com
external_ids:
  context7_id: /clerk/javascript
  github_repo: clerk/javascript
  npm_package: "@clerk/nextjs"
  purl: pkg:npm/%40clerk/nextjs
links:
  official_site: https://clerk.com
  documentation: https://clerk.com/docs
  repository: https://github.com/clerk/javascript
  changelog: https://clerk.com/changelog
  pricing: https://clerk.com/pricing
  security_advisories: https://clerk.com/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Hosted auth SaaS with a free monthly active user (MAU) tier and per-MAU/B2B add-on pricing; client SDKs are MIT licensed.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: Free with up to 50,000 monthly retained users per app.
    - name: Pro
      price_usd_month: 20
      summary: Per month billed annually with 50,000 MRU included and one SSO connection.
    - name: Business
      price_usd_month: 250
      summary: Per month billed annually with SOC2 report and enhanced dashboard roles.
    - name: Enterprise
      price_usd_month: null
      summary: Custom billed annually with tailored solutions and guarantees.
platforms:
  - cloud
  - browser
  - edge
  - ios
  - android
languages:
  - TypeScript
  - JavaScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained managed identity service with first-class Next.js, React, and Expo SDKs.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 7.10.11
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-03-03"}]
  lts: null
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-03-03"}]
fit:
  use_when:
    - statement: You want pre-built sign-in, MFA, passkeys, and B2B organization switcher UI running in minutes without managing auth infrastructure.
      evidence_ids:
        - ev-001
    - statement: You are building a Next.js, React, or Expo app and prefer outsourcing session security and enterprise SAML SSO maintenance.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You require 100% self-hosted open-source auth storing all user records directly inside your own PostgreSQL database (use Better Auth).
      evidence_ids:
        - ev-002
    - statement: You expect very high free-user MAU volume where per-MAU SaaS billing becomes expensive.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Hosted user directory creates vendor dependency and requires syncing user/organization webhooks into your application database.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:better-auth
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Clerk is managed SaaS with prebuilt UI; Better Auth is self-hosted open source inside your database.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nextjs
    relation: integrates_with
    source_version_range: ">=7"
    target_version_range: null
    conditions: Official @clerk/nextjs middleware and Server Component helpers.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:react
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Clerk provides React components and hooks for authentication UI in React applications.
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
  trust_notes: Verify webhook signatures with Svix headers and keep CLERK_SECRET_KEY strictly server-side.
evidence:
  - id: ev-001
    claim: Clerk provides MIT-licensed JS SDKs (@clerk/nextjs 7.10.11) for managed auth, MFA, SSO, and organizations.
    source_url: https://clerk.com/docs
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Clerk pricing page details free MAU limits and paid per-MAU / enterprise tiers.
    source_url: https://clerk.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Clerk lists versioned releases and changes.
    source_url: https://clerk.com/changelog
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Clerk describes the product, its features, and intended use.
    source_url: https://clerk.com
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Clerk pricing page lists Hobby free, Pro at $20 per month billed annually, Business at $250, and custom Enterprise.
    source_url: https://clerk.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40clerk%2Fnextjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40clerk%2Fnextjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact MAU pricing thresholds and enterprise SAML add-on rates are subject to vendor plan updates.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST
    - Webhooks
    - JWKS
  auth_methods:
    - api_key
    - oauth2
    - saml
    - passkeys
  free_tier_limits: Documented free MAU allowance on clerk.com/pricing
  data_portability: User export APIs and password-hash migration supported; hosted session engine is proprietary
---

# Clerk

## Overview
Clerk is a managed authentication and user-management platform built for modern web and mobile apps. It provides embeddable UI components, session management, passkeys, MFA, B2B organizations, and enterprise SSO without requiring your team to run an identity database.

## When to use
- Fast-moving SaaS products that want polished auth UI, organization switching, and SAML SSO out of the box.
- Teams using Next.js, React, Remix/React Router, or Expo that prefer managed session rotation and bot protection.

## When to avoid
- Products requiring full data sovereignty, air-gapped self-hosting, or zero per-MAU vendor costs (use Better Auth).

## Installation and setup
```bash
npm install @clerk/nextjs
```

## Configuration and usage
```ts
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();
```

## Limitations and trade-offs
- User profiles live in Clerk's hosted directory; relational joins in Postgres require syncing user/org events via webhooks.
- Per-MAU pricing and add-on fees scale with consumer user growth.

## Security and trust
- Never expose `CLERK_SECRET_KEY` to browser code; verify every inbound Clerk webhook signature before mutating local DB state.

## Version notes
- `@clerk/nextjs 7.10.11` (verified 2026-12-01 via npm): active v7 SDK series.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Managed auth platform and `@clerk/nextjs 7.10.11` | Clerk docs / npm | 2026-12-01 |
| `ev-002` | Freemium MAU pricing model | Clerk pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact MAU pricing thresholds and enterprise SAML add-on rates are subject to vendor plan updates.
