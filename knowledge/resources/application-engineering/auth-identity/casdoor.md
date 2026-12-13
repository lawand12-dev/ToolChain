---
schema_version: "2.0.0"
id: "tech:casdoor"
record_revision: 1
kind: "cloud_service"
name: "Casdoor"
aliases: ["Casdoor IAM"]
summary: "Open-source identity and access management platform providing SSO, OAuth2/OIDC, SAML, MFA, and user management for applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "self-hosted", "auth", "api-first", "security"]
maintainer: {name: "Casdoor contributors", type: "community", url: "https://casdoor.org"}
external_ids: {github_repo: "casdoor/casdoor"}
links: {official_site: "https://casdoor.org", documentation: "https://casdoor.org/docs/overview", repository: "https://github.com/casdoor/casdoor", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project; Casdoor Cloud or support terms are separate if used."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["Go", "TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.37.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2026-03-30"
    - major: '3'
      status: unknown
      released_at: "2026-04-11"
    - major: '4'
      status: current
      released_at: "2026-09-01"
fit:
  use_when:
    - {statement: "You need a self-hostable IAM with SSO, OAuth2/OIDC, SAML, MFA, organizations, and applications modelled centrally.", evidence_ids: ["ev-002"]}
    - {statement: "You want an open-source identity server integrated via standard OIDC/SAML SDKs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully managed vendor identity cloud with no server to operate (Okta/Auth0 territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your auth need is a tiny embedded library rather than a full IAM platform.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Casdoor centralises enterprise identity features under Apache-2.0, but you operate the IAM server, database, and provider configuration yourself when self-hosting.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:keycloak", relation: "alternative_to", status: "conditional", conditions: "Keycloak is a mature enterprise IAM; Casdoor is a younger Apache-2.0 IAM with organisation/application modelling and broad provider support.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a managed SaaS identity cloud; Casdoor is self-hostable open-source IAM you operate.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:logto", relation: "alternative_to", status: "conditional", conditions: "Logto focuses on modern customer identity experiences; Casdoor covers broader enterprise IAM (SAML/LDAP/organizations) self-hosted.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Casdoor holds identity data: run it behind HTTPS, protect admin accounts with MFA, scope API keys per application, and patch releases promptly."
evidence:
  - {id: "ev-001", claim: "Casdoor is distributed under the Apache License 2.0 in the casdoor/casdoor repository on GitHub.", source_url: "https://github.com/casdoor/casdoor/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Casdoor documentation describes Casdoor as an IAM/SSO platform covering OAuth2/OIDC, SAML, users, organizations, applications, and providers.", source_url: "https://casdoor.org/docs/overview", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms casdoor/casdoor latest stable version 4.37.0 (accessed 2026-12-12).","source_url":"https://github.com/casdoor/casdoor/releases/tag/v4.37.0","source_tier":"tier2_registry_advisory","version_scope":"4.37.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:casdoor: versions.tracked_majors (source: https://github.com/casdoor/casdoor/releases).'
    source_url: https://github.com/casdoor/casdoor/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Casdoor releases."
  - "Casdoor Cloud pricing/regions, if used, were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect", "SAML 2.0"]
  auth_methods: ["password", "oauth", "oidc", "saml", "ldap", "mfa", "passkeys", "social_login"]
  free_tier_limits: null
  data_portability: "Users, organizations, and applications are stored in your Casdoor deployment database and exportable via APIs."
---

# Casdoor

## Overview
Casdoor is an open-source identity and access management platform. It provides single sign-on with OAuth2/OIDC and SAML, social and enterprise identity providers, MFA, organizations, users, roles, and applications, so multiple apps delegate authentication and user management to one self-hostable IAM server.

## When to use
- Self-hosted enterprise SSO/IAM across many internal and customer applications.
- Products needing OIDC/SAML/LDAP providers with central user administration.

## When to avoid
- Fully managed identity clouds where you operate nothing (Auth0/Okta).
- Embedded in-process auth libraries where a separate IAM server is overkill.

## Installation and setup
Run Casdoor with Docker for a first deployment (production needs a real database and HTTPS):
```bash
docker run -d --name casdoor -p 8000:8000 casdoor/casdoor:latest
```

## Configuration and usage
Applications integrate through OIDC discovery; a minimal client configuration sketch:
```typescript
const casdoor = {
  issuer: "https://casdoor.example.com",
  clientId: "<your-casdoor-application-client-id>",
  redirectUri: "http://localhost:3000/callback",
  scope: "openid profile email",
};
```

## Limitations and trade-offs
- Self-hosting means operating upgrades, backups, TLS, and identity-provider secrets.
- Provider/protocol breadth requires careful per-application configuration review.
- Younger ecosystem than Keycloak; test SAML/LDAP edge cases explicitly.

## Security and trust
- Casdoor holds identity data: run it behind HTTPS, protect admin accounts with MFA, scope API keys per application, and patch releases promptly.
- Protect Casdoor admins with MFA/hardware keys and rotate application secrets least-privilege.
- License claims are evidenced by ev-001 (Apache-2.0); product claims are evidenced by ev-002.

## Version notes
- Casdoor versions semantically with frequent releases; pin a release and test OIDC/SAML provider upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Casdoor is distributed under the Apache License 2.0 in the casdoor/casdoor repository on GitHub. | https://github.com/casdoor/casdoor/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Casdoor documentation describes Casdoor as an IAM/SSO platform covering OAuth2/OIDC, SAML, users, organizations, applications, and providers. | https://casdoor.org/docs/overview | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Casdoor releases. Casdoor Cloud pricing/regions, if used, were not verified in this revision.
