---
schema_version: "2.0.0"
id: "tech:okta"
record_revision: 2
kind: "cloud_service"
name: "Okta"
aliases: ["Okta Identity Cloud"]
summary: "Okta is an enterprise customer- and workforce-identity cloud providing SSO, MFA, federation, directories, and OAuth/OIDC token services for applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security"]
maintainer: {name: "Okta", type: "company", url: "https://www.okta.com"}
links: {official_site: "https://www.okta.com", documentation: "https://developer.okta.com/docs/", repository: null, changelog: null, pricing: "https://www.okta.com/pricing/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Hosted identity pricing is plan- and usage-based; confirm current Okta pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Starter
      price_usd_month: 6
      summary: '$6/user/month billed annually*: SSO, MFA, Universal Directory, 5 Workflows; Start free trial. *$1,500 annual contract minimum for Workforce Identity'
    - name: Core Essentials
      price_usd_month: 14
      summary: '$14/user/month* billed annually: comparison-table suite between Starter and Essentials; page offers ''Core Essentials below for only $14 per user/month'' under Essentials card'
    - name: Essentials
      price_usd_month: 17
      summary: '$17/user/month billed annually: everything in Starter plus Adaptive MFA, Privileged Access, Lifecycle Management, Access Governance, 50 Workflows; Most Popular'
    - name: Professional
      price_usd_month: null
      summary: 'Inquire for pricing (custom quote): everything in Essentials plus Device Access, Privileged Access, Identity Security Posture Management, Identity Threat Protection, Sandbox, maximum Workflows'
    - name: Enterprise
      price_usd_month: null
      summary: 'Inquire for pricing (custom quote): everything in Professional plus API Access Management, Access Gateway, Identity Security Posture Management, Machine-to-Machine Tokens'
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Okta is a continuously updated managed identity SaaS; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need enterprise SSO, federation, MFA, and directory services without operating an identity server.", evidence_ids: ["ev-002"]}
    - {statement: "Your organisation standardises workforce/customer identity on Okta across many applications.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting or full data-residency control of the identity store inside your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You want auth tables in your database via a self-hosted library instead of per-user hosted pricing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Okta removes identity operations and enterprise federation burden, but user data, customisation, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is Okta's customer-identity product line; Okta Identity Cloud also covers workforce identity at enterprise scale.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:keycloak", relation: "alternative_to", conditions: "Okta is a hosted enterprise identity cloud, while Keycloak is a self-hostable open-source identity and access management server.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:clerk", relation: "alternative_to", conditions: "Both provide customer identity and authentication; Okta targets enterprise scale while Clerk targets developer-integrated app auth.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_okta_tenant", "api_secret"]
  trust_notes: "Protect Okta tenant admins with MFA/hardware keys, scope Management API tokens minimally, and validate token issuer/audience/signature in every API."
evidence:
  - {id: "ev-001", claim: "Okta presents Okta Identity Cloud on okta.com as its enterprise identity and access-management platform.", source_url: "https://www.okta.com/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Okta developer documentation covers OAuth 2.0/OIDC flows, tokens, users, groups, and application integration.", source_url: "https://developer.okta.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Starter $6/user/month, Core Essentials $14/user/month and Essentials $17/user/month; Professional/Enterprise inquire for pricing, per official Okta pricing page. (accessed 2026-12-12).", "source_url": "https://www.okta.com/pricing/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Okta legal page links Okta agreements, terms, and policies for its identity platform."
    source_url: "https://www.okta.com/legal"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Okta pricing, MAU/action limits, and plan-gated features were not verified in this revision; check okta.com/pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect", "SCIM"]
  auth_methods: ["password", "enterprise_sso", "social_login", "mfa", "passkeys", "saml"]
  free_tier_limits: null
  data_portability: "Users/groups can be exported via APIs/SCIM; hosted directory and policies are vendor-managed."
---

# Okta

## Overview
Okta is an enterprise identity cloud for workforce and customer identity. Applications delegate sign-in to Okta tenants and receive OAuth2/OIDC tokens, while Okta provides SSO, MFA, lifecycle/directory management, federation, and admin APIs instead of a self-hosted identity server.

## When to use
- You need enterprise SSO, federation, MFA, and directory services without operating an identity server.
- Your organisation standardises workforce/customer identity on Okta across many applications.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You require self-hosting or full data-residency control of the identity store inside your own infrastructure.
- You want auth tables in your database via a self-hosted library instead of per-user hosted pricing.

## Installation and setup
Create an Okta tenant/application, then install the SDK for your stack:

```bash
npm install @okta/okta-auth-js
```

## Configuration and usage
```typescript
import { OktaAuth } from '@okta/okta-auth-js';

const auth = new OktaAuth({
  issuer: 'https://<your-tenant>.okta.com',
  clientId: '<your-client-id>',
  redirectUri: 'http://localhost:3000/login/callback'
});
```

## Limitations and trade-offs
- Okta removes identity operations and enterprise federation burden, but user data, customisation, and cost are governed by the vendor tenant and plan.
- Customisation, user storage, and advanced features are plan- and tenant-bound; migration means re-homing users and policies.
- Per-user/per-action pricing can dominate cost at large consumer scale.

## Security and trust
- Protect Okta tenant admins with MFA/hardware keys, scope Management API tokens minimally, and validate token issuer/audience/signature in every API.
- Lock down tenant admins, rotate API tokens/secrets, and verify JWT issuer, audience, signature, and expiry on every protected API.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Okta is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Okta release notes for SDK changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Okta presents Okta Identity Cloud on okta.com as its enterprise identity and access-management platform. | https://www.okta.com/ | 2026-12-11 |
| `ev-002` | Official Okta developer documentation covers OAuth 2.0/OIDC flows, tokens, users, groups, and application integration. | https://developer.okta.com/docs/ | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Okta pricing, MAU/action limits, and plan-gated features were not verified in this revision; check okta.com/pricing.
