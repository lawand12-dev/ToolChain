---
schema_version: "2.0.0"
id: "tech:fusionauth"
record_revision: 1
kind: "cloud_service"
name: "FusionAuth"
aliases: ["FusionAuth by Invertase"]
summary: "FusionAuth is a customer-identity platform for OAuth/OIDC login, MFA, webhooks, and user management offered as FusionAuth Cloud or self-hosted deployments."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["self-hosted", "managed-saas", "auth", "api-first", "security"]
maintainer: {name: "FusionAuth", type: "company", url: "https://fusionauth.io"}
links: {official_site: "https://fusionauth.io", documentation: "https://fusionauth.io/docs/", repository: null, changelog: null, pricing: "https://fusionauth.io/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Cloud and self-hosted editions with free/community and paid tiers; confirm current FusionAuth pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Community
      price_usd_month: 0
      summary: '$0 self-hosted: Free/unlimited core authentication edition on own infrastructure, Community support (forums/GitHub); separate from paid Cloud tiers'
    - name: Starter
      price_usd_month: 162
      summary: '$162/mo starting price at default 1,000 MAUs (slider default), billed annually: Premium features incl. advanced MFA, breached password detection, app theming, basic hosting'
    - name: Essentials
      price_usd_month: 240
      summary: '$240/mo starting price at default 1,000 MAUs (slider default), billed annually: advanced connectivity/MFA, custom OAuth scopes, business hosting, email support (24-48h)'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom: card displays ''Starting at $ Contact us/mo, billed annually'' at default 1,000 MAUs — contact sales, no displayed fixed monthly price'
platforms: ["cloud", "browser", "linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "FusionAuth runs as vendor cloud or self-hosted; edition features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.69.4
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You want OAuth/OIDC identity with the option to self-host user data instead of a purely hosted directory.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs FusionAuth APIs, webhooks, MFA/passkeys, and multi-application user management.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want the lightest embeddable auth components with zero identity operations; self-hosting FusionAuth is real infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack already standardises on another identity platform and migration of users/policies is not warranted.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "FusionAuth trades hosted convenience for deployment control: self-hosting keeps data local but makes you operate the identity service.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:keycloak", relation: "alternative_to", status: "conditional", conditions: "Keycloak is the open-source self-hosted identity alternative to FusionAuth cloud/self-hosted editions.", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "database_access_if_self_hosted"]
  trust_notes: "Protect FusionAuth admin/API keys, put self-hosted instances behind TLS, and validate JWT issuer/audience/signature in every API."
evidence:
  - {id: "ev-001", claim: "FusionAuth presents FusionAuth on fusionauth.io as its customer identity and auth platform for cloud and self-hosted use.", source_url: "https://fusionauth.io/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official FusionAuth documentation covers OAuth/OIDC setup, users, applications, MFA, webhooks, and SDK/deployment options.", source_url: "https://fusionauth.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:fusionauth: pricing.tiers (source: https://fusionauth.io/pricing).'
    source_url: https://fusionauth.io/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fusionauth: versions.latest_stable (source: https://fusionauth.io/docs/release-notes).'
    source_url: https://fusionauth.io/docs/release-notes
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version and edition feature matrix were not pinned in this revision; check official FusionAuth releases/docs."
  - "FusionAuth pricing, user limits, and community-versus-paid edition boundaries were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect", "Webhooks"]
  auth_methods: ["password", "social_login", "enterprise_sso", "passwordless", "mfa", "passkeys"]
  free_tier_limits: null
  data_portability: "Self-hosted deployments keep user data in your database; cloud users can be exported via APIs."
---

# FusionAuth

## Overview
FusionAuth is a customer-identity platform providing OAuth2/OIDC login, registration, MFA, passkeys, webhooks, and user-management APIs. Unlike purely hosted rivals it can be self-hosted (keeping user data in your database) or consumed as FusionAuth Cloud, with edition-dependent features.

## When to use
- You want OAuth/OIDC identity with the option to self-host user data instead of a purely hosted directory.
- Your app needs FusionAuth APIs, webhooks, MFA/passkeys, and multi-application user management.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You want the lightest embeddable auth components with zero identity operations; self-hosting FusionAuth is real infrastructure.
- Your stack already standardises on another identity platform and migration of users/policies is not warranted.

## Installation and setup
For self-hosting, run FusionAuth with its database (see official quickstart for production topology), or create a FusionAuth Cloud tenant:

```bash
docker run -p 9011:9011 fusionauth/fusionauth-app
```

## Configuration and usage
```bash
# Self-hosted quickstart sketch - configure database URLs/secrets per official docs
docker run -p 9011:9011 fusionauth/fusionauth-app
```

## Limitations and trade-offs
- FusionAuth trades hosted convenience for deployment control: self-hosting keeps data local but makes you operate the identity service.
- Self-hosted FusionAuth is infrastructure you patch, back up, and scale; cloud removes that at per-user/plan cost.
- Edition/feature boundaries (community vs paid vs cloud) must be verified for your required auth methods.

## Security and trust
- Protect FusionAuth admin/API keys, put self-hosted instances behind TLS, and validate JWT issuer/audience/signature in every API.
- Put self-hosted FusionAuth behind TLS, rotate API keys, back up its database, and verify tokens (iss/aud/signature/expiry) in consuming APIs.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- FusionAuth is versioned software (cloud and self-hosted builds); pin versions and follow FusionAuth release notes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | FusionAuth presents FusionAuth on fusionauth.io as its customer identity and auth platform for cloud and self-hosted use. | https://fusionauth.io/ | 2026-12-11 |
| `ev-002` | Official FusionAuth documentation covers OAuth/OIDC setup, users, applications, MFA, webhooks, and SDK/deployment options. | https://fusionauth.io/docs/ | 2026-12-11 |

**Unknowns:** Exact/latest version and edition feature matrix were not pinned in this revision; check official FusionAuth releases/docs. FusionAuth pricing, user limits, and community-versus-paid edition boundaries were not verified in this revision.
