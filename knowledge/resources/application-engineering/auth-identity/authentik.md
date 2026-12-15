---
schema_version: "2.0.0"
id: "tech:authentik"
record_revision: 2
kind: "cloud_service"
name: "Authentik"
aliases: ["authentik"]
summary: "Open-source identity provider you self-host to provide SSO, MFA, social login, and OIDC/OAuth2 authentication for your applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "self-hosted", "auth", "security", "api-first"]
maintainer: {name: "Authentik Security", type: "company", url: "https://goauthentik.io"}
external_ids: {github_repo: "goauthentik/authentik"}
links: {official_site: "https://goauthentik.io", documentation: "https://docs.goauthentik.io/", repository: "https://github.com/goauthentik/authentik", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source core; enterprise features are commercial."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python", "TypeScript", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.11"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a self-hosted identity provider for SSO/OIDC/OAuth2, MFA, and social login under your control.", evidence_ids: ["ev-002"]}
    - {statement: "You need flows, policies, and enterprise protocols (SAML/LDAP) without a per-user SaaS bill.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer a fully managed identity SaaS and do not want to operate an identity server.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs only embedded library auth in your own database.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Authentik gives full identity control self-hosted, at the cost of operating/upgrading a critical security service yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:keycloak", relation: "alternative_to", status: "conditional", conditions: "Keycloak is the established self-hosted IAM alternative to Authentik.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is managed SaaS identity; Authentik is primarily self-hosted open source.", evidence_ids: ["ev-002"]}
  - target_id: "resource:openid-connect-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Authentik acts as an authentication server providing OAuth 2.0 and OpenID Connect providers to applications."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Authentik is a network identity service: put it behind TLS, back up its database/encryption keys, and patch promptly; protect admin flows with MFA."
evidence:
  - {id: "ev-001", claim: "Authentik core is distributed under the MIT License in the goauthentik/authentik repository on GitHub.", source_url: "https://github.com/goauthentik/authentik/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Authentik documentation covers installation, providers/flows, and integrating applications.", source_url: "https://docs.goauthentik.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026.11 confirmed via Official authentik docs releases index: newest release notes heading '2026.11'. See caveats (calver-style). (accessed 2026-12-12).", "source_url": "https://docs.goauthentik.io/releases/", "source_tier": "tier1_official_primary", "version_scope": "2026.11", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Authentik releases."
  - "Exact enterprise-edition feature/licensing boundary was not pinned in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect", "SAML 2.0", "LDAP"]
  auth_methods: ["password", "social_login", "enterprise_sso", "mfa", "passkeys", "webauthn"]
---

# Authentik

## Overview
Authentik is an open-source identity provider designed to be self-hosted. It provides authentication and authorization flows, SSO via OIDC/OAuth2 and SAML, MFA/passkeys, social login, and an admin UI, deployed typically with Docker Compose or Kubernetes.

## When to use
- Self-hosted SSO/identity for internal and customer applications.
- Teams requiring data control and flow-level customization.

## When to avoid
- Fully managed identity SaaS needs with no self-hosting capacity.
- Library-only embedded auth in your own database.

## Installation and setup
Self-host with Docker Compose (download the compose file and `.env` per official docs), then start:

```bash
docker compose up -d
```

## Configuration and usage
Create an OAuth2/OpenID provider and application in the Authentik admin UI, then validate tokens in your app; example token check configuration values:

```bash
AUTHENTIK_OIDC_ISSUER=https://auth.example.com/application/o/app/
AUTHENTIK_CLIENT_ID=<provider-client-id>
```

## Limitations and trade-offs
- Authentik gives full identity control self-hosted, at the cost of operating/upgrading a critical security service yourself.
- You operate upgrades, backups, and HA for a security-critical service.
- Enterprise features sit beyond the MIT core.

## Security and trust
- Authentik is a network identity service: put it behind TLS, back up its database/encryption keys, and patch promptly; protect admin flows with MFA.
- Run behind TLS, back up database and secret keys, restrict admin access with MFA, and patch promptly.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Authentik releases frequently; follow upgrade notes and test flows in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Authentik core is distributed under the MIT License in the goauthentik/authentik repository on GitHub. | https://github.com/goauthentik/authentik/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Authentik documentation covers installation, providers/flows, and integrating applications. | https://docs.goauthentik.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Authentik releases. Exact enterprise-edition feature/licensing boundary was not pinned in this revision.
