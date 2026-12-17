---
schema_version: 2.0.0
id: tech:supabase
record_revision: 6
kind: cloud_service
name: Supabase
aliases:
  - supabase.io
  - supabase cli
summary: Open-source Backend-as-a-Service built on PostgreSQL providing managed database, GoTrue authentication, object storage, realtime, and Deno edge functions.
primary_category: infrastructure-ops
subcategory: cloud-hosting
tags:
  - open-source
  - baas
  - postgresql
  - auth
  - self-hosted
  - free-tier
  - api-first
  - y-combinator
maintainer:
  name: Supabase Inc.
  type: company
  url: https://supabase.com
external_ids:
  context7_id: /supabase/supabase
  npm_package: '@supabase/supabase-js'
  purl: pkg:npm/%40supabase/supabase-js
  github_repo: supabase/supabase
links:
  official_site: https://supabase.com
  documentation: https://supabase.com/docs
  repository: https://github.com/supabase/supabase
  changelog: https://github.com/supabase/supabase/releases
  pricing: https://supabase.com/pricing
  security_advisories: https://github.com/supabase/supabase/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-003
pricing:
  model: freemium
  summary: Free tier available (projects pause on inactivity); paid plans scale by compute, storage, and bandwidth.
  status: verified
  evidence_ids:
    - ev-001
    - ev-004
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free for passion projects, projects paused after 1 week of inactivity.
    - name: Pro
      price_usd_month: 25
      summary: From $25 per month, first project included, 100,000 monthly active users included.
    - name: Team
      price_usd_month: 599
      summary: From $599 per month with SSO, SOC2 and ISO 27001, first project included.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing via sales contact.
platforms:
  - linux
  - macos
  - windows
  - cloud
  - edge
languages:
  - TypeScript
  - JavaScript
  - Python
  - Dart
  - Swift
  - Kotlin
  - SQL
software_status:
  state: active
  replaced_by: null
  note: Both managed cloud and Docker self-hosted stack supported.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.x
  tracked_majors:
    - major: '2'
      status: current
      released_at: '2022-10-11'
  lts: null
fit:
  use_when:
    - statement: You want an integrated PostgreSQL database, OAuth/JWT auth, file storage, and realtime subscriptions without assembling separate services.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: You want SQL portability with the option to self-host via Docker.
      evidence_ids:
        - ev-003
  avoid_when:
    - statement: You need only a raw managed PostgreSQL database without PostgREST, GoTrue, or BaaS abstractions.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Self-hosting the full multi-container Supabase stack requires managing Kong, GoTrue, PostgREST, Realtime, and Postgres together.
      evidence_ids:
        - ev-003
relationships:
  - target_id: tech:postgresql
    relation: requires
    source_version_range: null
    target_version_range: '>=15'
    conditions: PostgreSQL is the core storage and RLS engine behind Supabase.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:drizzle-orm
    relation: works_with
    source_version_range: null
    target_version_range: '>=0.30'
    conditions: Connect Drizzle directly via Supabase Postgres connection string or Supavisor pooler.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nextjs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Supabase JavaScript client is commonly used for data and auth in Next.js applications.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: 7.1
  permissions_required:
    - api_keys
    - database_credentials
  trust_notes: Enable Row Level Security (RLS) on every exposed Postgres table; never expose service_role key to browsers.
lock_in:
  level: medium
  database_portable: true
  self_hostable: true
  self_host_complexity: docker_compose
  local_dev_parity: full
ecosystem_health:
  maintainer_bus_factor: foundation_or_org
  governance_model: company_oss
  release_cadence: weekly
operations:
  compliance_certifications:
    - soc2_type2
    - iso27001
capabilities:
  - slug: managed-postgres-platform
    name: Managed PostgreSQL + Storage + Realtime
    docs_url: https://supabase.com/docs/guides/database
    summary: Standard PostgreSQL database bundled with REST API, realtime broadcasts, and object storage.
    evidence_id: ev-001
  - slug: gotrue-auth
    name: GoTrue Authentication with Row-Level Security
    docs_url: https://supabase.com/docs/guides/auth
    summary: Built-in OAuth/JWT authentication integrated directly with Postgres RLS policies.
    evidence_id: ev-002
evidence:
  - id: ev-001
    claim: Supabase is built on PostgreSQL and exposes database, realtime, storage, and edge functions.
    source_url: https://supabase.com/docs/guides/database
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Supabase provides authentication via GoTrue with OAuth providers and Row Level Security integration.
    source_url: https://supabase.com/docs/guides/auth
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Supabase repository is open-source and documents Docker self-hosting.
    source_url: https://github.com/supabase/supabase/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-004
    claim: Official Supabase pricing page documents free and paid project plans, usage limits, and add-on pricing.
    source_url: https://supabase.com/pricing
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official Supabase pricing page lists Free, Pro from $25 per month, Team from $599 per month, and custom Enterprise.
    source_url: https://supabase.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-006
    claim: Official Supabase JS client release v2.0.0 published 2022-10-11; v2.120.0 marked Latest 2026-11-30, confirming tracked major 2.
    source_url: https://github.com/supabase/supabase-js/releases/tag/v2.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-008
    claim: Official Y Combinator directory page lists this company in the Summer 2020 batch (Active).
    source_url: https://www.ycombinator.com/companies/supabase
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact current compute add-on pricing tiers should be re-checked directly on supabase.com/pricing before budgeting.
spec:
  service_model: baas
  self_hostable: true
  api_styles:
    - rest_postgrest
    - graphql_pg_graphql
    - realtime_websocket
    - postgresql_wire
  auth_methods:
    - api_key
    - jwt
    - oauth2
    - magic_link
  regions_summary: Multi-region AWS cloud hosting plus Docker self-hosting
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: Free tier available; inactive projects pause automatically.
  data_portability: High for PostgreSQL schema/data via pg_dump; moderate for GoTrue/edge function glue.
---

# Supabase

## Overview
Supabase is an open-source Backend-as-a-Service built on PostgreSQL that bundles a managed SQL database, auto-generated PostgREST APIs, GoTrue authentication, object storage, realtime channels, and Deno edge functions.

## When to use
- Rapidly shipping full-stack web or mobile applications that need relational SQL, auth, and file storage in one platform.
- Teams wanting PostgreSQL Row Level Security and standard SQL portability over proprietary NoSQL BaaS lock-in.

## When to avoid
- Workloads that only require plain managed PostgreSQL without BaaS API layers.

## Installation and setup
```bash
npm install @supabase/supabase-js
npx supabase init && npx supabase start
```

## Configuration and usage
```typescript
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);
```

## Limitations and trade-offs
- Self-hosting requires operating multiple coordinated containers beyond plain PostgreSQL.
- Free-tier cloud projects pause after periods of inactivity.

## Security and trust
- Always enable Row Level Security (RLS) on public schema tables; keep `service_role` keys strictly server-side.

## Version notes
- `@supabase/supabase-js` v2.x is the current client SDK series.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PostgreSQL foundation | Supabase database docs | 2026-12-01 |
| `ev-002` | GoTrue auth & RLS | Supabase auth docs | 2026-12-01 |
| `ev-003` | Open-source license & self-hosting | Supabase GitHub LICENSE | 2026-12-01 |
| `ev-004` | Project plans and usage pricing | Supabase pricing page | 2026-12-11 |

**Unknowns:** Current per-tier compute pricing rates should be confirmed on the live pricing page.
