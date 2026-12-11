---
schema_version: 2.0.0
id: tech:keycloak
record_revision: 1
kind: cloud_service
name: Keycloak
aliases:
- keycloak-server
summary: Open-source identity and access management server providing OpenID Connect/OAuth 2.0, SAML, user federation, and admin APIs for application authentication.
primary_category: application-engineering
subcategory: auth-identity
tags:
- open-source
- auth
- self-hosted
- api-first
- security
maintainer:
  name: Keycloak Project
  type: foundation
  url: https://www.keycloak.org
external_ids:
  github_repo: keycloak/keycloak
  purl: pkg:github/keycloak/keycloak@26.8.2
  context7_id: /keycloak/keycloak
links:
  official_site: https://www.keycloak.org
  documentation: https://www.keycloak.org/docs/latest/getting_started/
  repository: https://github.com/keycloak/keycloak
  changelog: https://github.com/keycloak/keycloak/releases
  security_advisories: https://github.com/keycloak/keycloak/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source server; hosting/support via Red Hat/cloud providers separately.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Java
software_status:
  state: active
  replaced_by: null
  note: 26.8.2 verified on GitHub (keycloak/keycloak) on 2026-12-11 under Apache-2.0.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 26.8.2
  lts: null
  tracked_majors:
  - major: '26'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: 'You need a standalone identity provider for many applications: one realm login shared across services via OIDC/SAML, with LDAP/AD or social federation.'
    evidence_ids:
    - ev-002
  - statement: Compliance or data-residency rules forbid hosted auth (Clerk/Auth0-class) and identity data must stay in your boundary.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want drop-in hosted signup/login components and zero IdP operations; Clerk/Auth.js/Better Auth reach working auth faster.
    evidence_ids:
    - ev-002
  - statement: You have a single small app and one login method; operating Keycloak + database is disproportionate.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Full enterprise IdP control with federation and no per-MAU billing, at the cost of operating, scaling, and securing a stateful identity server.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:clerk
  relation: alternative_to
  source_version_range: '>=26.0'
  target_version_range: null
  conditions: Clerk is a hosted auth platform with drop-in components; Keycloak is the self-hosted IdP you operate (realms, federation, themes).
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:authjs
  relation: works_with
  source_version_range: '>=26.0'
  target_version_range: null
  conditions: Auth.js apps commonly federate identity to a Keycloak realm via its generic OAuth/OIDC provider.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:better-auth
  relation: alternative_to
  source_version_range: '>=26.0'
  target_version_range: null
  conditions: Better Auth embeds auth library-side in your app; Keycloak externalizes identity as a standalone server with admin federation.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: maven
  openssf_scorecard: null
  permissions_required:
  - network_listen_8443
  - database_access
  trust_notes: 'Keycloak guards every federated login: protect the admin console (mTLS/IP allowlist), rotate realm keys/certs on incident, and use a real database + HA in production — never the dev H2 store.'
evidence:
- id: ev-001
  claim: Keycloak 26.8.2 is published on GitHub (keycloak/keycloak) under Apache-2.0.
  source_url: https://github.com/keycloak/keycloak/releases
  source_tier: tier1_official_primary
  version_scope: 26.8.2
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Keycloak getting-started documentation covers running the server (Docker/quarkus) and creating a first realm/user.
  source_url: https://www.keycloak.org/docs/latest/getting_started/
  source_tier: tier1_official_primary
  version_scope: 26.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Keycloak server administration documentation covers realms, clients, identity brokering, and user federation.
  source_url: https://www.keycloak.org/docs/latest/server_admin/
  source_tier: tier1_official_primary
  version_scope: 26.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Keycloak OpenID Connect documentation describes clients, scopes, tokens, and adapters for OIDC flows.
  source_url: https://www.keycloak.org/docs/latest/securing_apps/
  source_tier: tier1_official_primary
  version_scope: 26.x
  observed_at: '2026-12-11'
unknowns:
- Exact supported database/Kubernetes operator versions per Keycloak release should be confirmed in the 26.8.x release notes before production upgrades.
spec:
  service_model: paas
  self_hostable: true
  api_styles:
  - OIDC/OAuth2
  - SAML 2.0
  - REST Admin API
  auth_methods:
  - password
  - mfa_webauthn
  - social_federation
  - ldap_federation
  regions_summary: Self-hosted anywhere (Linux containers/VMs); no vendor region model
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: No license tier; you operate capacity, database, and backups
  data_portability: Users/groups/roles export via Admin API and realm export JSON; password hashes require smart migration (federation import) planning
---

# Keycloak

## Overview
Keycloak is the open-source identity and access management server (Java/Quarkus, Apache-2.0): applications register as clients in realms and delegate login to Keycloak over OpenID Connect/OAuth 2.0 or SAML, while Keycloak handles credential storage, MFA, identity brokering/federation from LDAP and social providers, user/role policy, and a full Admin REST API. It is the self-hosted counterpart to hosted auth platforms — roughly the Auth0 feature surface, operated by you, with no per-user pricing.

## When to use
- You need a standalone identity provider for many applications: one realm login shared across services via OIDC/SAML, with LDAP/AD or social federation.
- Compliance or data-residency rules forbid hosted auth (Clerk/Auth0-class) and identity data must stay in your boundary.
- You run a platform with fine-grained realm/client/role models and need a mature admin API + themes/branding.

## When to avoid
- You want drop-in hosted signup/login components and zero IdP operations; Clerk/Auth.js/Better Auth reach working auth faster.
- You have a single small app and one login method; operating Keycloak + database is disproportionate.

## Installation and setup
Run the pinned image in development mode (production uses `start` with a real database):

```bash
docker run -d --name keycloak -p 8443:8443 -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak:26.8.2 start-dev
```

## Configuration and usage
Production shape (Postgres-backed, HTTPS-terminated) — the dev command above is explicitly not for production:

```bash
docker run -d --name keycloak -p 8443:8443 -e KC_DB=postgres -e KC_DB_URL=jdbc:postgresql://db:5432/keycloak -e KC_DB_USERNAME=keycloak -e KC_DB_PASSWORD_FILE=/run/secrets/dbpass -e KC_HOSTNAME_URL=https://auth.example.com -v kc_secrets:/run/secrets:ro quay.io/keycloak/keycloak:26.8.2 start
```

## Limitations and trade-offs
- It is a stateful server to operate: HA clustering, database backups, and upgrade testing are yours (the operator helps, not eliminates).
- Realm/client/role modeling has a learning curve; over-modeling permissions up front creates migration debt.
- Dev-mode defaults (in-memory H2, admin/admin) must never reach a shared environment.

## Security and trust
- Put the Admin Console behind mTLS/VPN or IP allowlists; realm-admin compromise equals identity compromise for every client.
- Rotate signing keys and client secrets on schedule, enforce MFA for admins, and audit Admin API usage like a root account.

## Version notes
`26.8.2` (2026-11-05) is the latest verified release as of 2026-12-11; Keycloak ships frequent minors with quarterly-ish majors.
Check the operator/DB compatibility and migration notes in the release entry before crossing majors in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Keycloak 26.8.2 is published on GitHub (keycloak/keycloak) under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official Keycloak getting-started documentation covers running the server (Docker/quarkus) and creating a first realm/user. | www.keycloak.org | 2026-12-11 |
| `ev-003` | Official Keycloak server administration documentation covers realms, clients, identity brokering, and user federation. | www.keycloak.org | 2026-12-11 |
| `ev-004` | Official Keycloak OpenID Connect documentation describes clients, scopes, tokens, and adapters for OIDC flows. | www.keycloak.org | 2026-12-11 |

**Unknowns:** Exact supported database/Kubernetes operator versions per Keycloak release should be confirmed in the 26.8.x release notes before production upgrades.
