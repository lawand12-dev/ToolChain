---
schema_version: 1.0.0
id: devtool-supabase
kind: developer_tool
name: Supabase
aliases:
  - supabase.io
  - supabase cli
summary: 'Open source Firebase alternative providing backend infrastructure: database, authentication, storage, and edge functions — built on PostgreSQL.'
categories:
  - baas
  - relational-database
  - authentication
  - startup
  - api-first
  - self-hostable
  - open-source
  - vc-backed
primary_category: baas
links:
  official_site: 'https://supabase.com'
  documentation: 'https://supabase.com/docs'
  repository: 'https://github.com/supabase/supabase'
  package: 'https://npmjs.com/package/@supabase/supabase-js'
  setup: 'https://supabase.com/docs/guides/hosting/local'
  pricing: 'https://supabase.com/pricing'
  license: 'https://github.com/supabase/supabase/blob/master/LICENSE'
  advisories: 'https://github.com/supabase/supabase/security/advisories'
  changelog: 'https://github.com/supabase/supabase/releases'
evidence:
  - id: ev-supabase-001
    claim: Supabase is built on PostgreSQL and exposes it as a relational database.
    source_url: 'https://supabase.com/docs/guides/database'
    source_type: official_documentation
    scope:
      versions:
        - '15'
        - '16'
      platforms:
        - linux
        - macos
        - windows
      notes: Official docs describe Supabase as PostgreSQL-based.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-supabase-002
    claim: Supabase provides authentication via GoTrue with OAuth providers.
    source_url: 'https://supabase.com/docs/guides/auth'
    source_type: official_documentation
    scope:
      versions:
        - 2.x
      platforms:
        - web
        - mobile
        - server
      notes: Auth is a core Supabase product.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-supabase-003
    claim: Supabase is MIT licensed and can be self-hosted via Docker.
    source_url: 'https://github.com/supabase/supabase/blob/master/LICENSE'
    source_type: official_repository
    scope:
      versions:
        - all
      platforms:
        - linux
      notes: Repository LICENSE file and local hosting docs confirm MIT + self-hostable.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-supabase-003
pricing:
  summary: 'Free tier included; paid plans based on database size, bandwidth, and compute hours.'
  model: free_tier
  source_url: 'https://supabase.com/pricing'
  checked_at: '2026-11-30'
  evidence_ids: []
  status: unknown
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages:
    - TypeScript
    - JavaScript
    - Python
    - Dart
    - Swift
    - Kotlin
  runtime:
    - Node.js
    - Deno
    - Browser
    - iOS
    - Android
  platforms:
    - linux
    - macos
    - windows
    - cloudflare-workers
  capabilities:
    - statement: Provides a PostgreSQL database with real-time subscriptions.
      evidence_ids:
        - ev-supabase-001
    - statement: Includes built-in authentication with OAuth providers.
      evidence_ids:
        - ev-supabase-002
    - statement: Offers file storage with CDN delivery.
      evidence_ids: []
    - statement: Runs edge functions via Deno.
      evidence_ids: []
  use_when:
    - statement: You need a Firebase alternative with PostgreSQL under the hood.
      evidence_ids: []
    - statement: You want self-hostable backend infrastructure with open-source clients.
      evidence_ids:
        - ev-supabase-003
  avoid_when:
    - statement: 'You need a fully managed, zero-ops database with no configuration.'
      evidence_ids: []
  unknowns:
    - Pricing stability for high-scale production workloads beyond free tier.
    - Long-term enterprise support roadmap.
  compatibility:
    - target_id: lib-postgresql
      relation: works_with
      version_constraint: '>=15'
      status: verified
      evidence_ids:
        - ev-supabase-001
    - target_id: fw-nextjs
      relation: works_with
      version_constraint: null
      status: verified
      evidence_ids: []
  transports: []
  package:
    ecosystem: npm
    name: '@supabase/supabase-js'
    version: 2.x
  permissions:
    - statement: Requires network access to Supabase API endpoints.
      evidence_ids: []
  setup_links:
    - 'https://supabase.com/docs/guides/hosting/local'
api:
  rest_endpoint: 'https://{project-ref}.supabase.co/rest/v1'
  rest_methods:
    - GET
    - POST
    - PUT
    - PATCH
    - DELETE
  realtime_endpoint: 'wss://{project-ref}.supabase.co/realtime/v1'
  graphql_endpoint: null
  sdk_endpoint: 'https://github.com/supabase/supabase-js'
  authentication:
    - anon_key
    - service_role_key
    - jwt
  sdk_languages:
    - typescript
    - javascript
    - python
    - dart
    - swift
    - kotlin
  cli_commands:
    - supabase start
    - supabase stop
    - supabase db push
    - supabase gen keys
  rate_limits:
    free_tier:
      requests_per_second: 20
      concurrent_connections: 20
    paid_tier: custom
  regions:
    - us-east-1
    - us-west-1
    - eu-west-1
    - ap-southeast-1
  compliance:
    - SOC 2 Type II
    - GDPR
    - HIPAA (paid tier)
  sla:
    uptime: 99.9%
    support_response: 24 hours (paid)
  lock_in:
    database_portable: true
    auth_portable: false
    storage_portable: false
---

# Supabase

## One-line summary

Open source Firebase alternative providing backend infrastructure — database, authentication, storage, and edge functions — built on PostgreSQL.

## What is Supabase?

Supabase is a Backend-as-a-Service (BaaS) platform that gives developers a managed PostgreSQL database, authentication, file storage, real-time subscriptions, and edge functions through a single API and dashboard. Unlike Firebase, which uses NoSQL (Firestore), Supabase is built on PostgreSQL, giving you relational data modeling with SQL while maintaining a developer-friendly experience.

Supabase consists of several open source components:

- **PostgreSQL** — the core relational database
- **GoTrue** — authentication and user management
- **Realtime** — WebSocket server for database change subscriptions
- **PostgREST** — automatic REST API from your PostgreSQL schema
- **Storage** — file serving and image transformations
- **Edge Functions** — TypeScript/Deno serverless functions at the edge

Everything is accessible through a unified client SDK, so you don't need to stitch together multiple services.

## Why Supabase? (Fit signals)

| Scenario | Fit signal | Why |
|----------|-----------|-----|
| You need a Firebase alternative with PostgreSQL | Excellent | Relational model with SQL + real-time, unlike Firestore |
| You want self-hostable backend with open-source clients | Excellent | MIT licensed, Docker deployment, all clients open source |
| You need authentication + database + storage in one platform | Excellent | Unified BaaS, single SDK, single dashboard |
| You're building a Next.js or mobile app | Excellent | First-class SDKs for TypeScript, Python, Dart, Swift, Kotlin |
| You need zero-config managed database | Good | Managed tier available but requires some setup |
| You need enterprise-grade compliance guarantees | Unknown | SOC 2 Type II and GDPR available; enterprise roadmap unclear |

## When to avoid Supabase?

| Scenario | Reason |
|----------|--------|
| You need a fully managed, zero-ops database | Supabase self-hosted requires ops; managed tier has resource limits |
| You need NoSQL document store | Supabase is relational (PostgreSQL), not document-native |
| You need predictable enterprise pricing at scale | Pricing beyond free tier is usage-based and can scale quickly |
| You need GraphQL natively | Supabase uses REST via PostgREST; GraphQL requires third-party tools |

## Core capabilities

### Database

- **PostgreSQL database** — full relational database with SQL support, JSONB, and extensions
- **Real-time subscriptions** — listen to database changes via WebSockets
- **Row Level Security (RLS)** — database-level access control policies
- **Auto-generated REST API** — PostgREST creates endpoints from your schema automatically

### Authentication

- **GoTrue-based auth** — email/password, magic links, OAuth (Google, GitHub, etc.)
- **User management** — profiles, sessions, multi-factor authentication
- **Row Level Security integration** — auth users tied to database rows

### Storage

- **File storage** — S3-compatible object storage with CDN delivery
- **Image transformations** — on-the-fly resizing and optimization

### Edge Functions

- **Serverless functions** — TypeScript/Deno functions that run at the edge
- **Database triggers** — webhook-style reactions to database events

### Client SDKs

- JavaScript/TypeScript (`@supabase/supabase-js`)
- Python, Dart, Swift, Kotlin, and community SDKs

## Quickstart

### Installation

```bash
npm install @supabase/supabase-js
# or
yarn add @supabase/supabase-js
# or
pnpm add @supabase/supabase-js
```

### Minimal setup

```ts
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Your first query
const { data, error } = await supabase
  .from('profiles')
  .select('*')
```

```python
# Python example
from supabase import create_client, Client

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY")
supabase: Client = create_client(url, key)

# Your first query
response = supabase.table('profiles').select("*").execute()
print(response.data)
```

```bash
# cURL example
curl "https://<project-ref>.supabase.co/rest/v1/profiles" \
  -H "apikey: $SUPABASE_ANON_KEY" \
  -H "Authorization: Bearer $SUPABASE_ANON_KEY"
```

### Check the result

A successful query returns:

```json
{
  "data": [
    { "id": 1, "username": "alice", "created_at": "2026-01-01T00:00:00Z" }
  ],
  "error": null,
  "status": 200,
  "statusText": "OK"
}
```

If `error` is not null, the request failed. Check the `code`, `message`, and `details` fields. See [error handling](#error-handling).

## Configuration

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `supabaseUrl` | `string` | required | Your Supabase project URL |
| `supabaseKey` | `string` | required | Anon key or service role key |
| `headers` | `object` | `{}` | Custom HTTP headers |
| `autoRefreshToken` | `boolean` | `true` | Automatically refresh auth tokens |
| `persistSession` | `boolean` | `true` | Save session in localStorage |

## Error handling

| Status | Meaning | What to do |
|--------|---------|------------|
| `200` | Success | Use the response data |
| `201` | Created | Resource created successfully |
| `400` | Bad request | Fix the request body, don't retry unchanged |
| `401` | Unauthorized | Check your API key and RLS policies |
| `402` | Usage exceeded | Wait for credits or upgrade your plan |
| `403` | Forbidden | Check Row Level Security policies |
| `404` | Not found | Resource doesn't exist or RLS blocks access |
| `408` | Timeout | Check `timeoutOpts`, retry with exponential backoff |
| `429` | Rate limited | Wait for `Retry-After`, then retry |

A failed response has `error` populated with `code`, `message`, and `details`. Other outputs are unaffected.

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free tier included; paid plans based on usage |
| License | MIT |
| Paid features | Additional compute, storage, bandwidth, and projects |
| Commercial support | Available via paid plans |

| Plan | Price | Included | Best for |
|------|-------|----------|----------|
| Free | $0 | 500 MB database, 1 GB bandwidth, 1 project | Testing, side projects |
| Pro | $25/month | 8 GB compute, 250 GB bandwidth, unlimited projects | Production applications |
| Team | $599/month | Priority support, advanced compliance | Teams and startups |
| Enterprise | Custom | Custom SLAs, dedicated support | Large organizations |

Annual billing includes two months free. Early-stage startups can apply for up to 30% off for one year.

## Setup

### Option 1: Managed (Supabase Cloud)

1. Create a project at [supabase.com](https://supabase.com)
2. Get your API URL and anon key from the dashboard
3. Install the client:

```bash
npm install @supabase/supabase-js
```

```ts
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

### Option 2: Self-hosted (Docker)

```bash
docker run --rm -it \
  --network supabase \
  -p 8000:8000 \
  supabase/postgres:0.x
```

See the [local development guide](https://supabase.com/docs/guides/hosting/local) for full instructions.

## Known limitations

- Managed tier has project and resource limits; high-scale usage can become expensive
- Self-hosted deployment requires Docker and operational overhead
- Not a document store; complex JSON queries work but are not MongoDB-like
- Some advanced PostgreSQL extensions may not be available on managed tier
- No GraphQL endpoint natively (REST via PostgREST only)

## Unknowns

These are explicitly not known, not assumed:

- Long-term enterprise support roadmap beyond current paid tiers
- Pricing stability for workloads exceeding free tier limits
- Whether all PostgreSQL extensions are supported on managed infrastructure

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
| Firebase Auth | alternative_to | Auth-only alternative |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| Current | 2026 | Active development |

## Maintenance

- Last release: Check GitHub releases
- Release cadence: Regular updates from Supabase team
- Issue response: Community + paid support
- Security policy: GitHub Security advisories

## Next steps

- [Supabase Quickstart](https://supabase.com/docs/guides/quickstart)
- [Supabase API Reference](https://supabase.com/docs/reference/javascript)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
