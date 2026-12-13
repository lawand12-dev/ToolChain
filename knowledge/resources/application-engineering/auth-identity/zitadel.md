---
schema_version: "2.0.0"
id: "tech:zitadel"
record_revision: 1
kind: "cloud_service"
name: "ZITADEL"
aliases: ["Zitadel IAM"]
summary: "API-first identity infrastructure offering the same platform as managed cloud or self-hosted deployment with OIDC, SAML, passkeys, and multi-tenancy."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["auth", "self-hosted", "api-first", "security", "gpl"]
maintainer: {name: "ZITADEL", type: "company", url: "https://zitadel.com"}
external_ids: {github_repo: "zitadel/zitadel"}
links:
  official_site: "https://zitadel.com"
  documentation: "https://zitadel.com/docs"
  repository: "https://github.com/zitadel/zitadel"
  changelog: "https://github.com/zitadel/zitadel/releases"
  pricing: "https://zitadel.com/pricing"
  security_advisories: "https://github.com/zitadel/zitadel/security"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "AGPL-3.0 open-source core (with LICENSING.md exceptions) usable self-hosted; managed cloud and enterprise support are paid."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0/month: try all features; unlimited users/organizations, 100 Daily Active Users, all security features, 3 identity providers, custom workflows'
    - name: Pro
      price_usd_month: 100
      summary: '$100/month cloud plan: everything in Free, starts with 25,000 Daily Active Users/month included, custom domain, 99.5% uptime, business-hours professional support'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom/contact sales: cloud or own infrastructure, unlimited Daily Active Users, custom support SLA, technical account manager, volume discounts, commercial license, custom MSA'
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  note: "ZITADEL states cloud and self-hosted run the same codebase; some enterprise features/licence exceptions are documented in LICENSING.md."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.22.0"
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2024-08-29"
    - major: '3'
      status: unknown
      released_at: "2025-05-02"
    - major: '4'
      status: current
      released_at: "2025-07-31"
fit:
  use_when:
    - {statement: "You need a multi-tenant identity platform (OIDC/SAML, organizations, passkeys/MFA) that you can run as managed cloud or self-hosted with the same codebase.", evidence_ids: ["ev-002"]}
    - {statement: "You are building B2B SaaS identity with instances/organizations, delegated role management, and an audit event stream.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a tiny embedded auth library inside your app instead of operating a separate identity service and database.", evidence_ids: ["ev-002"]}
    - {statement: "Your licence review cannot accept AGPL-3.0 obligations (with documented exceptions) for your distribution model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ZITADEL offers cloud/self-host parity and strong multi-tenancy, but self-hosting makes PostgreSQL operations, upgrades, and licence compliance your responsibility.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:keycloak", relation: "alternative_to", conditions: "ZITADEL and Keycloak are both self-hostable identity platforms; ZITADEL emphasizes instance-level multi-tenancy and cloud parity.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "requires", conditions: "Self-hosted ZITADEL requires PostgreSQL (v14 or newer per ZITADEL docs) as its datastore.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:better-auth", relation: "alternative_to", conditions: "ZITADEL is a standalone identity service; Better Auth is an embedded TypeScript library in your app.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_access"]
  trust_notes: "Review LICENSING.md exceptions before distribution, protect admin/service accounts, and follow ZITADEL security advisories and hardening guides."
evidence:
  - id: "ev-001"
    claim: "ZITADEL's GitHub repository publishes its LICENSE as AGPL-3.0 with a LICENSING.md policy describing exceptions for specific directories."
    source_url: "https://github.com/zitadel/zitadel/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "ZITADEL self-hosting documentation describes deploying on Linux, Docker, or Kubernetes with minimal configuration."
    source_url: "https://help.zitadel.com/self-hosting"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms zitadel/zitadel latest stable version 4.22.0 (accessed 2026-12-12)."
    source_url: https://github.com/zitadel/zitadel/releases/tag/v4.22.0
    source_tier: tier2_registry_advisory
    version_scope: "4.22.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:zitadel: pricing.tiers (source: https://zitadel.com/pricing).'
    source_url: https://zitadel.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:zitadel: versions.tracked_majors (source: https://github.com/zitadel/zitadel/releases).'
    source_url: https://github.com/zitadel/zitadel/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: []
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "gRPC", "Connect RPC", "OIDC"]
  auth_methods: ["password", "passkeys", "mfa", "social_login", "saml", "oidc", "ldap"]
---

# ZITADEL

## Overview
ZITADEL is an API-first identity and access-management platform for authentication and authorization. The same codebase runs as ZITADEL Cloud or self-hosted, supports multi-level tenancy (instances, organizations, projects), OIDC/SAML, passkeys and MFA, and exposes REST, gRPC, and Connect APIs. Self-hosting requires PostgreSQL; the core licence is AGPL-3.0 with documented exceptions.

## When to use
- B2B/multi-tenant identity with organizations, delegated administration, and audit trails.
- Regulated or sovereign deployments that need to self-host identity while keeping a cloud-parity path.

## When to avoid
- Single-app auth that an embedded library (Better Auth, Passport) covers without a separate identity service.
- Distribution models incompatible with AGPL-3.0 terms after reviewing LICENSING.md exceptions.

## Installation and setup
For self-hosting, use the official Docker Compose example (same codebase as ZITADEL Cloud):

```bash
curl -LO https://raw.githubusercontent.com/zitadel/zitadel/main/deploy/compose/docker-compose.yml
curl -LO https://raw.githubusercontent.com/zitadel/zitadel/main/deploy/compose/.env.example
cp .env.example .env
docker compose up -d --wait
```

## Configuration and usage
Create a human user through the V2 REST API (from official ZITADEL docs):

```bash
curl -X POST https://$ZITADEL_DOMAIN/v2/users/human \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"username": "alice@example.com", "profile": {"givenName": "Alice"}}'
```

## Limitations and trade-offs
- Operating ZITADEL means operating PostgreSQL, upgrades, backups, and its admin plane.
- Licence exceptions and enterprise features must be verified per component in LICENSING.md.

## Security and trust
- Harden the instance admin plane, rotate service-account keys, and restrict network exposure of management APIs.
- Follow ZITADEL technical advisories and keep self-hosted deployments patched; plan zero-downtime updates deliberately.

## Version notes
- ZITADEL releases frequently from the zitadel/zitadel repository; exact version not recorded here.
- Cloud and self-hosted run the same codebase per ZITADEL, but upgrade timing differs — track their release/support pages.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AGPL-3.0 LICENSE (see LICENSING.md exceptions) | https://github.com/zitadel/zitadel/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | ZITADEL self-hosting documentation | https://help.zitadel.com/self-hosting | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official releases. Exact ZITADEL release version and which enterprise features are licence-gated were not verified in this revision; check LICENSING.md and release notes.
