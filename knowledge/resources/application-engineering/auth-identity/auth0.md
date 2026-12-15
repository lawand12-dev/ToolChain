---
schema_version: "2.0.0"
id: "tech:auth0"
record_revision: 3
kind: "cloud_service"
name: "Auth0"
aliases: ["Auth0 by Okta"]
summary: "Okta's managed customer identity platform providing hosted authentication, social/enterprise login, MFA, and authorization for applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "free-tier", "security"]
maintainer: {name: "Okta", type: "company", url: "https://auth0.com"}
links:
  official_site: "https://auth0.com"
  documentation: "https://auth0.com/docs"
  repository: "https://github.com/auth0/auth0-cli"
  pricing: "https://auth0.com/pricing"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium identity SaaS priced by monthly active users; Free/Essentials/Professional starting prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-003"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; up to 25,000 monthly active users."
    - name: "Essentials"
      price_usd_month: 35
      summary: "B2C from $35/month at 500 MAUs (B2B starting price $150/month); scales by MAU tier."
    - name: "Professional"
      price_usd_month: 240
      summary: "B2C from $240/month at 500 MAUs (B2B starting price $800/month)."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Contact us; custom pricing."
platforms: ["cloud", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  note: "Auth0 is a managed SaaS by Okta; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want hosted login pages, social/enterprise connections, MFA, and user management without operating an identity server.", evidence_ids: ["ev-002"]}
    - {statement: "You need OIDC/OAuth2 tokens, Organizations, and admin tooling integrated into web/mobile applications.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting or full data residency control of the identity store and cannot accept a managed SaaS boundary.", evidence_ids: ["ev-002"]}
    - {statement: "You want auth tables inside your own database with a self-hosted library instead of per-user hosted pricing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Auth0 removes identity operations and UI burden, but user data, customizations, and pricing are governed by the vendor platform and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:clerk", relation: "alternative_to", conditions: "Auth0 and Clerk are both managed hosted identity platforms with different developer/UX models.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:better-auth", relation: "alternative_to", conditions: "Auth0 is managed SaaS; Better Auth is a self-hosted TypeScript library storing users in your database.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:keycloak", relation: "alternative_to", conditions: "Auth0 is hosted SaaS; Keycloak is self-hosted identity and access management.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_auth0_tenant"]
  trust_notes: "Protect tenant admin access with MFA, use least-privilege Management API tokens, and validate tokens/issuers in every API."
evidence:
  - id: "ev-001"
    claim: "Auth0 (by Okta) presents Auth0 on auth0.com as its managed customer identity and authentication platform."
    source_url: "https://auth0.com/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Auth0 documentation covers authentication flows, token validation, connections, and application integration."
    source_url: "https://auth0.com/docs"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Auth0 pricing page lists Free, Essentials, Professional and Enterprise plans priced by monthly active users for B2C and B2B use cases (accessed 2026-12-12)."
    source_url: "https://auth0.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Auth0 pricing page lists Free, Essentials, Professional and Enterprise plans priced by monthly active users."
    source_url: "https://auth0.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact latest stable version was not verified in this revision; check official releases.", "Auth0 pricing, MAU limits, and plan-gated features were not verified in this revision; check the official Auth0 pricing page."]
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect"]
  auth_methods: ["password", "social_login", "enterprise_sso", "passwordless", "mfa", "passkeys"]
---

# Auth0

## Overview
Auth0 is Okta's managed customer-identity platform. Applications delegate login to Auth0 tenants with database, social, and enterprise connections, receive OAuth2/OIDC tokens, and use hosted pages, MFA, Organizations, and user-management APIs instead of operating an identity server.

## When to use
- Products that want hosted auth UI, enterprise SSO, and compliance operations handed to a vendor.
- Multi-application identities with centralized users, roles, and login policies.

## When to avoid
- Self-hosted-only or data-residency-constrained deployments that cannot use a managed US/global tenant as documented for your plan.
- Teams wanting auth data in their own database and library-level control.

## Installation and setup
There is nothing to install for the service — create an Auth0 tenant, register an application, and install the SDK for your stack (example: the Auth0 SPA SDK):

```bash
npm install @auth0/auth0-spa-js
```

## Configuration and usage
Create a client and redirect to hosted login:

```typescript
import { createAuth0Client } from "@auth0/auth0-spa-js";

const auth0 = await createAuth0Client({
  domain: "<your-tenant>.auth0.com",
  clientId: "<your-client-id>",
});
await auth0.loginWithRedirect();
```

## Limitations and trade-offs
- Customization, user storage, and some features are plan- and tenant-bound; migration away means re-homing users/tokens.
- Per-MAU pricing can dominate cost at consumer scale.

## Security and trust
- Lock down tenant admins with MFA/hardware keys, scope Management API tokens minimally, and rotate client secrets.
- Validate `iss`, `aud`, signature, and expiry on every backend token verification.

## Version notes
- Auth0 is a continuously updated SaaS; pin SDK versions and follow Auth0 SDK changelogs.
- Review Auth0 pricing/plan limits before launch because MAU definitions drive cost.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Auth0 official site (Okta) | https://auth0.com/ | 2026-12-11 |
| `ev-002` | Official Auth0 documentation | https://auth0.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official releases. Auth0 pricing, MAU limits, and plan-gated features were not verified in this revision; check the official Auth0 pricing page.
