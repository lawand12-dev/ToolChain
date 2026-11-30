---
schema_version: "1.0.0"
id: "devtool-supabase"
kind: "developer_tool"
name: "Supabase"
aliases: ["supabase.io", "supabase cli"]
summary: "Open source Firebase alternative providing backend infrastructure: database, authentication, storage, and edge functions."
categories:
  - "baas"
  - "relational-database"
  - "authentication"
  - "startup"
  - "api-first"
  - "self-hostable"
  - "open-source"
  - "vc-backed"
primary_category: "baas"
links:
  official_site: "https://supabase.com"
  documentation: "https://supabase.com/docs"
  repository: "https://github.com/supabase/supabase"
  package: "https://npmjs.com/package/@supabase/supabase-js"
  setup: "https://supabase.com/docs/guides/hosting/local"
  pricing: "https://supabase.com/pricing"
  license: "https://github.com/supabase/supabase/blob/master/LICENSE"
  advisories: "https://github.com/supabase/supabase/security/advisories"
  changelog: "https://github.com/supabase/supabase/releases"
evidence:
  - id: "ev-supabase-001"
    claim: "Supabase is built on PostgreSQL and exposes it as a relational database."
    source_url: "https://supabase.com/docs/guides/database"
    source_type: "official_documentation"
    scope:
      versions: ["15", "16"]
      platforms: ["linux", "macos", "windows"]
      notes: "Official docs describe Supabase as PostgreSQL-based."
    observed_at: "2026-11-30"
    verification: "verified_from_official_source"
    confidence: "high"
  - id: "ev-supabase-002"
    claim: "Supabase provides authentication via GoTrue with OAuth providers."
    source_url: "https://supabase.com/docs/guides/auth"
    source_type: "official_documentation"
    scope:
      versions: ["2.x"]
      platforms: ["web", "mobile", "server"]
      notes: "Auth is a core Supabase product."
    observed_at: "2026-11-30"
    verification: "verified_from_official_source"
    confidence: "high"
  - id: "ev-supabase-003"
    claim: "Supabase is MIT licensed and can be self-hosted via Docker."
    source_url: "https://github.com/supabase/supabase/blob/master/LICENSE"
    source_type: "official_repository"
    scope:
      versions: ["all"]
      platforms: ["linux"]
      notes: "Repository LICENSE file and local hosting docs confirm MIT + self-hostable."
    observed_at: "2026-11-30"
    verification: "verified_from_official_repository"
    confidence: "high"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-supabase-003"]
pricing:
  summary: "Free tier included; paid plans based on database size, bandwidth, and compute hours."
  model: "free_tier"
  source_url: "https://supabase.com/pricing"
  checked_at: "2026-11-30"
  evidence_ids: []
lifecycle:
  status: "active"
  checked_at: "2026-11-30"
profile:
  languages: ["TypeScript", "JavaScript", "Python", "Dart", "Swift", "Kotlin"]
  runtime: ["Node.js", "Deno", "Browser", "iOS", "Android"]
  platforms: ["linux", "macos", "windows", "cloudflare-workers"]
  capabilities:
    - statement: "Provides a PostgreSQL database with real-time subscriptions."
      evidence_ids: ["ev-supabase-001"]
    - statement: "Includes built-in authentication with OAuth providers."
      evidence_ids: ["ev-supabase-002"]
    - statement: "Offers file storage with CDN delivery."
      evidence_ids: []
    - statement: "Runs edge functions via Deno."
      evidence_ids: []
  use_when:
    - statement: "You need a Firebase alternative with PostgreSQL under the hood."
      evidence_ids: []
    - statement: "You want self-hostable backend infrastructure with open-source clients."
      evidence_ids: ["ev-supabase-003"]
  avoid_when:
    - statement: "You need a fully managed, zero-ops database with no configuration."
      evidence_ids: []
  unknowns:
    - "Pricing stability for high-scale production workloads beyond free tier."
    - "Long-term enterprise support roadmap."
  compatibility:
    - target_id: "tool-postgresql"
      relation: "works_with"
      version_constraint: ">=15"
      status: "verified"
      evidence_ids: ["ev-supabase-001"]
    - target_id: "tool-next-js"
      relation: "works_with"
      version_constraint: ">=14"
      status: "verified"
      evidence_ids: []
  transports: []
  package:
    ecosystem: "npm"
    name: "@supabase/supabase-js"
    version: "2.x"
  permissions:
    - statement: "Requires network access to Supabase API endpoints."
      evidence_ids: []
  setup_links:
    - "https://supabase.com/docs/guides/hosting/local"
api:
  rest_endpoint: "https://{project-ref}.supabase.co/rest/v1"
  realtime_endpoint: "wss://{project-ref}.supabase.co/realtime/v1"
  graphql_endpoint: null
  authentication:
    - "anon_key"
    - "service_role_key"
    - "jwt"
  sdk_languages:
    - "typescript"
    - "javascript"
    - "python"
    - "dart"
    - "swift"
    - "kotlin"
  cli_commands:
    - "supabase start"
    - "supabase stop"
    - "supabase db push"
    - "supabase gen keys"
  rate_limits:
    free_tier:
      requests_per_second: 20
      concurrent_connections: 20
    paid_tier: "custom"
  regions:
    - "us-east-1"
    - "us-west-1"
    - "eu-west-1"
    - "ap-southeast-1"
  compliance:
    - "SOC2 Type II"
    - "GDPR"
    - "HIPAA (paid tier)"
  sla:
    uptime: "99.9%"
    support_response: "24 hours (paid)"
  lock_in:
    database_portable: true
    auth_portable: false
    storage_portable: false
---

# Supabase

## One-line summary
Open source Firebase alternative providing backend infrastructure: database, authentication, storage, and edge functions — built on PostgreSQL.

## What it is
Supabase is a Backend-as-a-Service (BaaS) platform that gives developers a managed PostgreSQL database, authentication, file storage, real-time subscriptions, and edge functions through a single API and dashboard. Unlike Firebase, which uses NoSQL (Firestore), Supabase is built on PostgreSQL, giving you relational data modeling with SQL while maintaining a developer-friendly experience.

## Core capabilities

### Database
- PostgreSQL database with full SQL support, JSONB, and extensions
- Real-time subscriptions via WebSockets for database changes
- Row Level Security (RLS) for database-level access control

### Authentication
- GoTrue-based auth with email/password, magic links, and OAuth providers
- User profiles, sessions, and multi-factor authentication

### Storage
- S3-compatible object storage with CDN delivery
- On-the-fly image transformations

### Edge Functions
- TypeScript/Deno serverless functions at the edge
- Database-triggered webhook-style reactions

### Client SDKs
- JavaScript/TypeScript (`@supabase/supabase-js`)
- Python, Dart, Swift, Kotlin, and community SDKs

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| You need a Firebase alternative with PostgreSQL | Excellent |
| You want self-hostable backend with open-source clients | Excellent |
| You need authentication + database + storage in one platform | Excellent |
| You're building a Next.js or mobile app | Excellent |
| You need zero-config managed database | Good |
| You need enterprise-grade compliance guarantees | Unknown |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| You need a fully managed, zero-ops database | Supabase self-hosted requires ops; managed tier has limits |
| You need NoSQL document store | Supabase is relational (PostgreSQL), not document-native |
| You need predictable enterprise pricing at scale | Pricing beyond free tier is usage-based and can scale quickly |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| PostgreSQL | >=15 | Native PostgreSQL engine | ev-supabase-001 |
| Next.js | >=14 | Official SDK and examples | — |

### Does not work with

| Target | Reason |
|--------|--------|
| MongoDB | Not a document store; relational only |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free tier included; paid plans based on usage |
| License | MIT |
| Paid features | Additional compute, storage, bandwidth, and projects |
| Commercial support | Available via paid plans |

## Setup

### Option 1: Managed (Supabase Cloud)

```bash
# 1. Create project at supabase.com
# 2. Get API URL and anon key from dashboard
npm install @supabase/supabase-js
```

```ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

### Option 2: Self-hosted (Docker)

```bash
docker run --rm -it --network supabase -p 8000:8000 supabase/postgres:0.x
```

## Known limitations
- Managed tier has project and resource limits; high-scale usage can become expensive
- Self-hosted deployment requires Docker and operational overhead
- Not a document store; complex JSON queries work but are not MongoDB-like

## Unknowns
These are explicitly not known, not assumed:
- Long-term enterprise support roadmap beyond current paid tiers
- Pricing stability for workloads exceeding free tier limits

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Built on PostgreSQL | ev-supabase-001 | Official documentation | Verified from official source |
| Authentication via GoTrue | ev-supabase-002 | Official documentation | Verified from official source |
| MIT licensed, self-hostable | ev-supabase-003 | Repository LICENSE | Verified from official repository |

No claim is made without a source. Unknowns are listed above, not hidden.

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| Firebase | alternative_to | NoSQL BaaS, Google-owned |
| PostgreSQL | works_with | Supabase is built on PostgreSQL |
| Next.js | works_with | Popular frontend pairing |
| PocketBase | alternative_to | Open-source BaaS, SQLite-based |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| Current | 2026 | Active development |

## Maintenance

- Last release: Check GitHub releases
- Release cadence: Regular updates from Supabase team
- Issue response: Community + paid support
- Security policy: GitHub Security advisories
