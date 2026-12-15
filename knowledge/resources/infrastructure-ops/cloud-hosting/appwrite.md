---
schema_version: "2.0.0"
id: "tech:appwrite"
record_revision: 2
kind: "cloud_service"
name: "Appwrite"
aliases: []
summary: "Open-source Backend-as-a-Service providing authentication, databases, storage, functions, realtime, and messaging APIs, self-hosted with Docker or hosted as Appwrite Cloud."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "baas", "auth", "api-first", "self-hosted", "free-tier"]
maintainer:
  name: "Appwrite"
  type: "company"
  url: "https://appwrite.io"
external_ids:
  github_repo: "appwrite/appwrite"
links:
  official_site: "https://appwrite.io"
  documentation: "https://appwrite.io/docs"
  repository: "https://github.com/appwrite/appwrite"
  changelog: "https://github.com/appwrite/appwrite/releases"
  pricing: "https://appwrite.io/pricing"
  security_advisories: "https://github.com/appwrite/appwrite/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "BSD-3-Clause software free to self-host; Appwrite Cloud has free and paid tiers whose current limits/prices are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 'Free tier: 2 projects, 1 TablesDB/1 bucket/2 functions per project, unlimited hosted sites/requests, 75K MAU, 500K reads, 250K writes, 2GB storage, 5GB bandwidth, 750K executions, 1 member; projects pause after 1 week inactivity'
    - name: Pro
      price_usd_month: 25
      summary: 'From $25/month pay-as-you-go (includes $10 compute credits/mo per project), no pausing, unlimited databases/buckets/functions/members, 200K MAU, 1.75M reads, 750K writes, 150GB storage, 2TB bandwidth, daily backups, email support'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing via contact sales: uptime SLAs, 24/7 private Slack, success manager, SSO, custom org roles, SOC-2/HIPAA/BAA, activity logs, 90-day retention, custom backups, advanced self-hosting'
platforms: ["linux", "macos", "windows", "browser", "cloud", "ios", "android"]
languages: ["PHP", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "BSD-3-Clause upstream; the hosted Cloud service and self-hosted releases roll independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.8.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-09-03'
    - major: '1'
      status: unknown
      released_at: '2022-09-14'
    - major: '2'
      status: current
      released_at: '2026-09-04'
fit:
  use_when:
    - statement: "You want a bundled backend (auth, database, storage, functions, realtime) through hosted or self-hosted APIs/SDKs instead of assembling separate services."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need direct unrestricted SQL access, a specific database engine's features, or domain logic that belongs in a custom backend service."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One BaaS API surface across cloud or your Docker deployment, traded against Appwrite's data model, query limits, and vendor SDK conventions."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted Appwrite runs as a Docker Compose stack on your servers; Appwrite Cloud removes that requirement."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:supabase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "BaaS alternative to Supabase for teams preferring Appwrite's bundled services, SDKs, and self-hosted deployment model over a PostgreSQL-centred backend."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:firebase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Appwrite is an open-source backend platform with auth, databases, and functions, while Firebase is Google's hosted backend platform for apps."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "project_api_keys", "outbound_network"]
  trust_notes: "Project API keys bypass user permissions: keep server keys in secret storage, scope sessions/teams in app code, and treat self-hosted instances like production databases."
evidence:
  - id: "ev-001"
    claim: "The appwrite/appwrite repository LICENSE is the BSD 3-Clause License text (BSD-style terms with a non-endorsement clause)."
    source_url: "https://github.com/appwrite/appwrite/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Appwrite documentation covers authentication, databases, storage, functions, realtime, messaging, SDKs, and self-hosting."
    source_url: "https://appwrite.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official appwrite/appwrite release 2.8.0 confirms latest stable version 2.8.0."
    source_url: "https://github.com/appwrite/appwrite/releases/tag/2.8.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.8.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official appwrite/appwrite releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/appwrite/appwrite/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official appwrite/appwrite LICENSE file contains the BSD 3-Clause License text."
    source_url: "https://github.com/appwrite/appwrite/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official appwrite/appwrite README.md presents the Appwrite project."
    source_url: "https://github.com/appwrite/appwrite/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest Appwrite release and current Cloud free/paid tier limits are not pinned here; check appwrite/appwrite releases and official pricing before committing."
spec:
  service_model: "baas"
  self_hostable: true
  api_styles: ["REST", "GraphQL", "Realtime websocket", "client SDKs"]
  auth_methods: ["api_key", "jwt", "oauth2", "email_password", "magic_url"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Appwrite Cloud offers a free tier; exact current limits are not pinned here"
  data_portability: "Collections/documents and storage objects are exportable via API/self-hosted data; auth users, teams, and function config need re-creation elsewhere"
---

# Appwrite

## Overview
Appwrite is a BSD-3-Clause Backend-as-a-Service bundling user authentication, databases, file storage, serverless functions, realtime subscriptions, and messaging behind REST/GraphQL APIs and client SDKs for web and mobile. Run it as Appwrite Cloud or self-host the Docker Compose stack on your own servers — the same project model either way.

## When to use
- You want a bundled backend (auth, database, storage, functions, realtime) through hosted or self-hosted APIs/SDKs instead of assembling separate services.

## When to avoid
- You need direct unrestricted SQL access, a specific database engine's features, or domain logic that belongs in a custom backend service.

## Installation and setup
Self-host with the official Docker Compose bundle on a server (or create an Appwrite Cloud project), then create a project and API keys in the console:

```bash
docker compose up -d   # from the official self-hosted Appwrite bundle; see docs for current compose file
```

## Configuration and usage
Use a client SDK with your project endpoint/ID; keep privileged API keys server-side only:

```javascript
import { Client, Databases } from "appwrite";
const client = new Client().setEndpoint("https://cloud.appwrite.io/v1").setProject("<project-id>");
const databases = new Databases(client);
```

## Limitations and trade-offs
- Appwrite's document database and query model are not a general SQL engine: complex joins, transactions, and reporting may need denormalisation or export.
- Functions, storage rules, and team/role models are Appwrite-specific; porting an application means re-creating them behind another API.

## Security and trust
- Server API keys act with elevated privilege: store them in a secret manager/CI secrets and never ship them in browsers or mobile apps.
- Model permissions (teams, roles, collection-level rules) explicitly and test them; default-open collections are a common BaaS footgun.

## Version notes
- Appwrite follows semver for self-hosted releases while Cloud rolls continuously; the exact latest stable release is not pinned — check GitHub releases before upgrading a self-hosted stack.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The appwrite/appwrite repository LICENSE is the BSD 3-Clause License text (BSD-style terms with a non-endorsement clause). | github.com | 2026-12-11 |
| `ev-002` | Official Appwrite documentation covers authentication, databases, storage, functions, realtime, messaging, SDKs, and self-hosting. | appwrite.io | 2026-12-11 |

**Unknowns:** Latest Appwrite release and current Cloud free/paid tier limits are not pinned here; check appwrite/appwrite releases and official pricing before committing.
