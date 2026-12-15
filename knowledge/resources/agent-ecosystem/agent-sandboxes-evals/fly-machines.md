---
schema_version: 2.0.0
id: tech:fly-machines
record_revision: 2
kind: cloud_service
name: Fly Machines
aliases:
- Machines API
summary: Fly.io lightweight VMs managed through the Machines REST API and flyctl for running stateful workloads, sandboxes, and agent environments near users.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- managed-saas
- api-first
- sandbox
- containers
- distributed-systems
- cli-first
maintainer:
  name: Fly.io
  type: company
  url: https://fly.io
external_ids: {}
links:
  official_site: https://docs.fly.io/machines/api
  documentation: https://docs.fly.io/machines/
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: Fly.io Machines are usage-billed hosted VMs; exact per-machine pricing/regions were not pinned here.
  status: unknown
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free monthly plan; includes $5 of usage, up to 3 Machines and 3 Sprites, 1 user, and community support.
    - name: Pay As You Go
      price_usd_month: 0
      summary: $0/month plus usage, billed monthly; no minimum spend, up to 100 Machines and 100 Sprites, and email support.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing and limits; includes custom limits on Machines, Sprites, and volumes, volume discounts on committed spend, and reserved capacity.
    - name: Developer
      price_usd_month: 4
      summary: Managed Postgres cluster plan at $4/month; shared-1x CPU, 256MB RAM, includes up to 5GB storage, and pauses after 15 minutes without a client.
    - name: Basic
      price_usd_month: 38
      summary: Managed Postgres cluster plan at $38/month; shared-2x CPU, 1GB RAM; includes high availability, automated backups, connection pooling, and point-in-time restore.
    - name: Starter
      price_usd_month: 72
      summary: Managed Postgres cluster plan at $72/month; shared-2x CPU, 2GB RAM; includes high availability, automated backups, connection pooling, and point-in-time restore.
    - name: Launch
      price_usd_month: 282
      summary: Managed Postgres cluster plan at $282/month; performance-2x CPU, 8GB RAM; includes high availability, automated backups, connection pooling, and point-in-time restore.
    - name: Scale
      price_usd_month: 962
      summary: Managed Postgres cluster plan at $962/month; performance-4x CPU, 32GB RAM; includes high availability, automated backups, connection pooling, and point-in-time restore.
    - name: Performance
      price_usd_month: 1922
      summary: Managed Postgres cluster plan at $1,922/month; performance-8x CPU, 64GB RAM; includes high availability, automated backups, connection pooling, and point-in-time restore.
    - name: Standard
      price_usd_month: 29
      summary: Support plan at $29/month; 36-hour first response time and technical architecture support.
    - name: Premium
      price_usd_month: 199
      summary: Support plan at $199/month; 24-hour first response, 1-hour first response for urgent issues, dedicated Slack support, and quarterly Solutions Architecture sessions.
platforms:
- cloud
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: Managed Fly.io Machines API; flyctl is the companion CLI (separate Apache-2.0 client tooling).
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: Your agents/workloads need lightweight VMs you create, stop, snapshot, and schedule programmatically via a REST API.
    evidence_ids: ["ev-002"]
  - statement: You need stateful near-user execution environments rather than pure functions or long-lived servers.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a turnkey code-interpreter sandbox API rather than raw VM primitives you assemble yourself.
    evidence_ids: ["ev-002"]
  - statement: You cannot use Fly.io cloud regions/tokens for compliance or data-residency reasons.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Machines are VM primitives: isolation, images, networking, secrets, and lifecycle cleanup are your design responsibility.'
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both support isolated agent execution; Fly Machines are general-purpose lightweight VMs via API, E2B is a purpose-built code-interpreter sandbox service.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:vercel-sandbox"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both run isolated agent code; Fly Machines are general-purpose lightweight VMs you assemble via API while Vercel Sandbox is a managed ephemeral sandbox service."
  status: "conditional"
  evidence_ids: ["ev-003"]
- target_id: "tech:modal"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both support isolated agent execution; Fly Machines are raw VM primitives via REST API while Modal packages sandboxes inside a serverless and GPU platform."
  status: "conditional"
  evidence_ids: ["ev-004"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["fly_api_token", "outbound_https_api_machines_dev"]
  trust_notes: 'Machines API tokens can create/destroy VMs: scope tokens narrowly, keep them out of workloads running untrusted code, and audit machine lifecycles.'
evidence:
- id: ev-001
  claim: 'Fly.io Machines API docs: manage apps, Machines, volumes, certificates and tokens with the Machines REST API, OpenAPI spec, and fly-go client.'
  source_url: https://docs.fly.io/machines/api
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Fly.io Machines documentation covers creating and managing Machines as lightweight VMs for applications and workloads.
  source_url: https://docs.fly.io/machines/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official Vercel documentation describes Vercel Sandbox for running code in isolated ephemeral environments."
  source_url: "https://vercel.com/docs/vercel-sandbox"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Modal documentation describes Sandboxes for running commands with scaling, persistence, and snapshots."
  source_url: "https://modal.com/docs/guide/sandbox"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact Fly Machines pricing, regions, machine sizes, and snapshot/retention limits were not pinned here.
- Service license/terms were not verified from a LICENSE file; recorded as Proprietary/unknown.
spec:
  service_model: iaas
  self_hostable: false
  api_styles: ["rest_http", "cli"]
  auth_methods: ["api_token"]
---

# Fly Machines

## Overview
Fly Machines are lightweight virtual machines on Fly.io, managed programmatically through the Machines REST API (with an OpenAPI spec and fly-go client) and the flyctl CLI. Instead of a fixed server shape, you create, start/stop, snapshot, and destroy individual Machines and attach volumes — a primitive that can back sandboxes, builders, agents, and stateful services close to users.

## When to use
- Agent/sandbox infrastructure built on VM primitives you control via API.
- Stateful workloads needing per-machine lifecycle, volumes, and regional placement.

## When to avoid
- Teams wanting a ready-made code-interpreter sandbox API (no VM assembly).
- Compliance setups that forbid Fly.io regions or API-token-based control planes.

## Installation and setup
Authenticate to the Machines API with a Fly.io API token (flyctl login creates one), then call the REST API from your control plane:

```bash
export FLY_API_TOKEN="..."
curl https://api.machines.dev/v1/apps/my-app/machines -H "Authorization: Bearer $FLY_API_TOKEN"
```

## Configuration and usage
Create machines with an image/config via POST to the app's machines endpoint, manage volumes/secrets/certificates through the same API, and terminate machines you no longer need. Prefer flyctl (`flyctl auth token`) or scoped tokens over root tokens in automation.

```text
POST https://api.machines.dev/v1/apps/{app_name}/machines
Authorization: Bearer $FLY_API_TOKEN
{ "region": "iad", "config": { "image": "<image>", "auto_destroy": true } }
```

## Limitations and trade-offs
- VM primitives, not a sandbox product: images, networking, secrets, and cleanup are on you.
- API tokens are powerful (create/destroy machines and tokens); leaked tokens are infrastructure-compromising.

## Security and trust
- Credentials: Fly API tokens — scope, rotate, and keep them in your control plane, never inside untrusted agent workloads.
- Set auto_destroy/timeouts for ephemeral agent machines and audit orphan machines/volumes.
- Treat machine contents as untrusted if agents run generated code inside them.

## Version notes
Recorded as `unversioned` with no `latest_stable`: Fly Machines is a hosted API/service and no exact stable release was pinned during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Machines REST API for apps, machines, volumes, certificates, tokens | docs.fly.io/machines/api | 2026-12-11 |
| `ev-002` | Machines documentation for lightweight VM workloads | docs.fly.io/machines/ | 2026-12-11 |

**Unknowns:** Exact pricing, regions, sizes, and retention limits were not pinned here.
