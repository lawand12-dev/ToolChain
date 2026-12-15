---
schema_version: "2.0.0"
id: "tech:nhost"
record_revision: 2
kind: "cloud_service"
name: "Nhost"
aliases: []
summary: "Hosted open-source backend platform providing PostgreSQL with an instant GraphQL API, authentication, file storage, and serverless functions managed per project."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "baas", "postgresql", "auth", "api-first", "graphql"]
maintainer:
  name: "Nhost"
  type: "company"
  url: "https://nhost.io"
links:
  official_site: "https://nhost.io"
  documentation: "https://docs.nhost.io"
  repository: "https://github.com/nhost/nhost"
  changelog: null
  pricing: "https://nhost.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary hosted platform billed by project resources/usage with possible free tier; current limits and prices belong on official Nhost pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: '$0/month: limit of 1 project (paused after 1 week inactivity); 1 GB database, 1 GB storage, 5 GB egress, functions, realtime APIs, IaC, community support'
    - name: Pro
      price_usd_month: 25
      summary: 'From $25/month: everything in Starter plus 10 GB database, 50 GB storage/egress, automated backups, point-in-time recovery, email support; $15 compute credits incl.'
    - name: Team
      price_usd_month: 599
      summary: 'From $599/month: everything in Pro plus SOC 2 Type II, email support SLA, dedicated Discord, external databases, advanced GraphQL; $15 compute credits incl.'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom/contact us: everything in Team plus SLAs, dedicated technical account manager, dedicated clusters (add-on); no fixed price extracted'
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted backend rolls continuously; client SDKs/CLI release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want hosted PostgreSQL with an instant GraphQL API plus auth, storage, and functions, without operating Hasura/auth/storage services yourself."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully self-hosted backend stack you operate end-to-end, or direct control over every service component behind the GraphQL API."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Managed Postgres/GraphQL/auth/storage/functions in one project, traded against hosted-service lock-in and usage-based pricing you must model."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Each Nhost project is backed by PostgreSQL, exposed through GraphQL/REST auth services while still being a real SQL database you can query/migrate."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:supabase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted Postgres BaaS alternative to Supabase for teams preferring Nhost's GraphQL-first auth/storage/functions project model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hasura"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Nhost exposes PostgreSQL through Hasura GraphQL, automatic REST APIs, and authentication."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["service_api_keys", "admin_token", "outbound_network"]
  trust_notes: "Admin/service keys can read project data and manage users: keep them server-side in secret storage, scope anon/user roles in Postgres/GraphQL permissions, and rotate leaked keys immediately."
evidence:
  - id: "ev-001"
    claim: "Official Nhost site describes its hosted PostgreSQL backend with GraphQL API, authentication, storage, and functions; specific current pricing is not pinned here."
    source_url: "https://nhost.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Nhost documentation covers projects, GraphQL API/permissions, authentication, storage, serverless functions, and client SDKs."
    source_url: "https://docs.nhost.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The official Nhost pricing page describes plans for its hosted PostgreSQL backend platform."
    source_url: "https://nhost.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact free/paid tier limits, regions, and current prices change over time; check official Nhost pricing and docs before budgeting or migrating data."
spec:
  service_model: "baas"
  self_hostable: false
  api_styles: ["GraphQL", "REST (auth/storage)", "PostgreSQL wire protocol", "client SDKs"]
  auth_methods: ["jwt", "oauth2", "api_key", "email_password"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "PostgreSQL data is dumpable with standard tools; GraphQL permissions, auth users, storage objects, and functions need re-creation elsewhere"
---

# Nhost

## Overview
Nhost is a hosted Backend-as-a-Service platform: each project gets a managed PostgreSQL database fronted by an instant GraphQL API, plus built-in user authentication, file storage, and serverless functions, wired together with client SDKs. It is the managed counterpart to assembling Hasura plus auth/storage services yourself.

## When to use
- You want hosted PostgreSQL with an instant GraphQL API plus auth, storage, and functions, without operating Hasura/auth/storage services yourself.

## When to avoid
- You need a fully self-hosted backend stack you operate end-to-end, or direct control over every service component behind the GraphQL API.

## Installation and setup
Create a project in the Nhost dashboard/console, run your migrations, and point a client SDK at the project subdomain (verify current SDK package names in official docs):

```bash
npm install @nhost/nhost-js
```

## Configuration and usage
Create a client with the project subdomain, then query GraphQL or use auth/storage helpers; privileged admin keys stay server-side:

```javascript
import { NhostClient } from "@nhost/nhost-js";
const nhost = new NhostClient({ subdomain: "<project-subdomain>" });
const { data, error } = await nhost.graphql.request("query { users { id email } }");
```

## Limitations and trade-offs
- The GraphQL API is generated from your Postgres schema/permissions: powerful, but schema design and row-level permissions become your security model.
- Auth users, storage buckets, and functions are Nhost project constructs; leaving the platform means re-creating them, even though the Postgres data dumps cleanly.

## Security and trust
- Keep admin/service secrets out of browsers and mobile apps; anon and user roles should only reach data your Postgres permissions allow.
- Review GraphQL permissions and storage rules like firewall rules — an over-permissive table exposes rows through the instant API immediately.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; SDK/CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Nhost site describes its hosted PostgreSQL backend with GraphQL API, authentication, storage, and functions; specific current pricing is not pinned here. | nhost.io | 2026-12-11 |
| `ev-002` | Official Nhost documentation covers projects, GraphQL API/permissions, authentication, storage, serverless functions, and client SDKs. | docs.nhost.io | 2026-12-11 |

**Unknowns:** Exact free/paid tier limits, regions, and current prices change over time; check official Nhost pricing and docs before budgeting or migrating data.
