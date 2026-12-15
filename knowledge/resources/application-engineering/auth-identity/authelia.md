---
schema_version: "2.0.0"
id: "tech:authelia"
record_revision: 2
kind: "cloud_service"
name: "Authelia"
aliases: []
summary: "Open-source authentication and authorization server providing single sign-on and multi-factor authentication in front of applications protected by forward-auth portals."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "self-hosted", "auth", "security", "reverse-proxy"]
maintainer: {name: "Authelia contributors", type: "community", url: "https://www.authelia.com"}
external_ids: {github_repo: "authelia/authelia"}
links: {official_site: "https://www.authelia.com", documentation: "https://www.authelia.com/documentation/", repository: "https://github.com/authelia/authelia", changelog: null, pricing: null, security_advisories: "https://github.com/authelia/authelia/security/advisories"}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source self-hosted SSO and MFA server."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Authelia is a self-hosted server, not a hosted SaaS; you operate it in front of your reverse proxy."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.39.28"
  lts: null
  tracked_majors:
    - major: '3'
      status: unknown
      released_at: "2020-01-24"
    - major: '4'
      status: current
      released_at: "2019-12-10"
fit:
  use_when:
    - {statement: "You self-host apps behind a reverse proxy and need SSO plus MFA via forward auth.", evidence_ids: ["ev-002"]}
    - {statement: "Your infra team wants an open-source identity portal backed by LDAP or file users.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a hosted identity cloud with SLAs; managed IdPs fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You only need app-embedded auth tables in your own database.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Authelia gives self-hosted SSO/MFA with forward auth, traded against operating the identity server and its storage yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:authentik", relation: "alternative_to", status: "conditional", conditions: "Authentik is a fuller self-hosted identity provider with flows and SCIM; Authelia focuses on SSO/MFA portals.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:keycloak", relation: "alternative_to", status: "conditional", conditions: "Keycloak is a full identity broker; Authelia is a lighter SSO/MFA front door for proxied apps.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nginx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Authelia documents NGINX forward-auth integration for proxied applications."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listen", "persistent_storage", "network_socket"]
  trust_notes: "Authelia guards your apps: keep secrets in environment config, restrict the admin portal, and back up its encryption keys and user store."
evidence:
  - {id: "ev-001", claim: "The authelia/authelia repository distributes Authelia under the Apache-2.0 License.", source_url: "https://github.com/authelia/authelia", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Authelia documentation covers deployment, forward auth, multi-factor authentication, and identity providers.", source_url: "https://www.authelia.com/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official authelia/authelia release v4.39.28 confirms latest stable version 4.39.28.", source_url: "https://github.com/authelia/authelia/releases/tag/v4.39.28", source_tier: "tier1_official_primary", version_scope: "4.39.28", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official authelia/authelia releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/authelia/authelia/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Authelia documentation provides an NGINX integration guide for using Authelia as a forward-auth provider with NGINX."
    source_url: "https://www.authelia.com/integration/proxies/nginx/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Authelia version was not verified in this revision; check official Authelia releases."
  - "Exact latest stable Authelia version was not verified in this revision; check the Authelia releases."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OpenID Connect", "LDAP"]
  auth_methods: ["forward_auth", "oidc", "ldap", "mfa_totp", "mfa_webauthn"]
---
# Authelia
## Overview
Authelia is a self-hosted SSO and MFA server.
It sits behind reverse proxies using forward-auth checks.
Users authenticate through the Authelia portal.
Backends can be LDAP or file-based user stores.
Session and regulation settings live in YAML configuration.
## When to use
- You self-host apps behind a reverse proxy and need SSO plus MFA via forward auth.
- Your infra team wants an open-source identity portal backed by LDAP or file users.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You want a hosted identity cloud with SLAs; managed IdPs fit better.
- You only need app-embedded auth tables in your own database.
## Installation and setup
Run Authelia from its container image or binary release:
```bash
docker run --name authelia -v ./config:/config authelia/authelia
```
## Configuration and usage
A minimal server and session configuration:
```yaml
server:
  address: tcp://0.0.0.0:9091
session:
  secret: ${SESSION_SECRET}
  expiration: 1h
  inactivity: 5m
```
Point your proxy's forward-auth endpoint at Authelia and protect each app.
## Limitations and trade-offs
- You operate upgrades, backups, and key management yourself.
- Forward-auth integration differs per proxy (Traefik, NGINX, Caddy).
- Authelia is an authentication front door, not a full user-directory product.
- Misconfigured access rules can lock users out; test in staging.
## Security and trust
- Authelia guards your apps: keep secrets in environment config, restrict the admin portal, and back up its encryption keys and user store.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin Authelia images by version tag, not floating tags.
- Back up encryption keys before upgrading majors.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The authelia/authelia repository distributes Authelia under the Apache-2.0 License. | https://github.com/authelia/authelia | 2026-12-11 |
| `ev-002` | Official Authelia documentation covers deployment, forward auth, multi-factor authentication, and identity providers. | https://www.authelia.com/documentation/ | 2026-12-11 |
**Unknowns:** Exact latest stable Authelia version was not verified in this revision; check official Authelia releases. Exact latest stable Authelia version was not verified in this revision; check the Authelia releases.
