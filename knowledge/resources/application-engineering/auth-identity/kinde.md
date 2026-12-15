---
schema_version: "2.0.0"
id: "tech:kinde"
record_revision: 2
kind: "cloud_service"
name: "Kinde"
aliases: []
summary: "Managed customer identity platform providing authentication, organizations, roles, and billing links for SaaS applications via SDKs and APIs."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security", "javascript", "typescript"]
maintainer: {name: "Kinde", type: "company", url: "https://kinde.com"}
links: {official_site: "https://kinde.com", documentation: "https://kinde.com/docs", repository: null, changelog: null, pricing: "https://kinde.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted identity pricing is plan- and usage-based; confirm current Kinde pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0 forever: 10,500 monthly active users (MAU), no credit card; email/SMS/social login, MFA, B2B organizations, custom domain, 2 environments; 0.7% fee if billing via Kinde'
    - name: Pro
      price_usd_month: 25
      summary: '$25/month base (page: indicative, varies with usage): all Free plus uncapped MAU/organizations, BYO SMS provider, API keys, passkeys, unlimited webhooks/roles/flags/properties'
    - name: Plus
      price_usd_month: 75
      summary: '$75/month base (indicative): all Pro plus free enterprise SSO, API permissions/scopes, org-owned M2M apps, 6 environments, 1 advanced organization; 0.6% Kinde-billing transaction fee'
    - name: Scale
      price_usd_month: 250
      summary: '$250/month base (indicative): all Plus plus SCIM directory sync (3 included), 5 advanced organizations, 11 environments, MFA workflow trigger; 0.5% Kinde-billing transaction fee'
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kinde is a continuously updated managed identity SaaS; features and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Your SaaS app needs hosted sign-in with organizations, roles, and user management without operating an identity server.", evidence_ids: ["ev-002"]}
    - {statement: "You want developer-first SDKs and hosted auth UI components/sessions integrated into a web application.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the identity store or full data-residency control in your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer owning auth tables in your database through a self-hosted library instead of hosted per-user pricing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kinde removes identity operations and auth UI burden, but users, policies, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk and Kinde are both developer-first managed customer identity platforms with different SDK and pricing models.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a broad managed identity platform; Kinde targets SaaS customer identity with organizations and roles built in.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:firebase", relation: "alternative_to", status: "conditional", conditions: "Both provide managed authentication for applications; Kinde focuses on SaaS organizations and roles while Firebase Auth is part of Google's mobile backend suite.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_kinde_tenant", "api_key"]
  trust_notes: "Keep Kinde management keys server-side, validate access tokens issuer/audience/signature in APIs, and restrict tenant admins with MFA."
evidence:
  - {id: "ev-001", claim: "Kinde presents Kinde on kinde.com as its managed customer identity platform for applications.", source_url: "https://kinde.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kinde documentation covers authentication, organizations, roles and permissions, users, sessions, and SDK integration.", source_url: "https://kinde.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Free base plan includes 10,500 monthly active users free with no credit card; next tier base price $25 with $0.0175 per extra MAU, per official Kinde pricing page. (accessed 2026-12-12).", "source_url": "https://kinde.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Kinde pricing page describes plans for its managed customer identity platform, including a free tier."
    source_url: "https://kinde.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Kinde pricing, MAU limits, and plan-gated features were not verified in this revision; check kinde.com/pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect"]
  auth_methods: ["password", "social_login", "mfa", "passwordless"]
---

# Kinde

## Overview
Kinde is a managed customer identity platform for SaaS applications. Applications delegate sign-up and sign-in to Kinde tenants and integrate SDKs for sessions, organizations, roles, and permissions, while Kinde operates the hosted identity infrastructure.

## When to use
- SaaS products needing hosted customer auth with organizations and roles.
- Teams wanting SDK-first integration instead of building auth flows and admin UI.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Self-hosted identity or strict data-residency requirements.
- Frameworks where a self-hosted auth library in your database fits better.

## Installation and setup
Create a Kinde application, then install the SDK for your framework (Next.js shown):

```bash
npm install @kinde-oss/kinde-auth-nextjs
```

## Configuration and usage
Configure the Kinde domain and client credentials in server environment variables, then wrap routes with the framework handler provided by the SDK:

```typescript
// app/api/auth/[kindeAuth]/route.ts (Next.js App Router pattern)
import { handleAuth } from "@kinde-oss/kinde-auth-nextjs/server";

export const GET = handleAuth();
```

## Limitations and trade-offs
- User storage, auth policies, and hosted UI behaviour are tenant- and plan-bound.
- Per-user pricing can dominate cost at large consumer scale.
- Migration means re-homing users and reissuing sessions in the new provider.

## Security and trust
- Keep Kinde management keys server-side, validate access tokens issuer/audience/signature in APIs, and restrict tenant admins with MFA.
- Rotate client secrets and API keys if exposed, and verify webhook signatures.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Kinde is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Kinde changelog and release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Kinde presents Kinde on kinde.com as its managed customer identity platform for applications. | https://kinde.com | 2026-12-11 |
| `ev-002` | Official Kinde documentation covers authentication, organizations, roles and permissions, users, sessions, and SDK integration. | https://kinde.com/docs | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Kinde pricing, MAU limits, and plan-gated features were not verified in this revision; check kinde.com/pricing.
