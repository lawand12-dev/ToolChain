---
schema_version: "2.0.0"
id: "tech:frontegg"
record_revision: 2
kind: "cloud_service"
name: "Frontegg"
aliases: []
summary: "Managed customer identity platform providing authentication, user management, authorization, and admin portal components for B2B SaaS."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security", "frontend", "components"]
maintainer: {name: "Frontegg", type: "company", url: "https://frontegg.com"}
links: {official_site: "https://frontegg.com", documentation: "https://frontegg.com/docs", repository: null, changelog: null, pricing: "https://frontegg.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted identity pricing is plan- and usage-based; confirm current Frontegg pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Pay as you go
      price_usd_month: 0
      summary: $0/month; billed based on monthly active users, with up to 7,500 monthly active users and 5 enterprise connections (SSO/SCIM); unlimited organizations, fully customized hosted login, and custom domain.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes everything in Pay as you go, plus add-ons, multiple environments, advanced fraud protection, 99.99% uptime SLA, and premium support.
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Frontegg is a continuously updated managed identity SaaS; features and pricing change by plan."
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
    - {statement: "Your B2B SaaS needs hosted customer auth plus ready-made user-management and admin portal components.", evidence_ids: ["ev-002"]}
    - {statement: "Tenants need self-service user, role, and organization management without building an admin console.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the identity store inside your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You only need minimal login tokens and prefer owning auth tables via a self-hosted library.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Frontegg removes identity and admin-portal operations, but users, policies, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is a developer-first hosted auth platform; Frontegg emphasizes built-in B2B user-management and admin portal components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a broad managed identity platform; Frontegg bundles customer identity with SaaS admin-portal tooling.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:okta", relation: "alternative_to", status: "conditional", conditions: "Okta is an enterprise hosted identity platform; Frontegg bundles customer identity with SaaS admin-portal tooling.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_frontegg_tenant", "api_key"]
  trust_notes: "Keep Frontegg API keys server-side, validate JWT issuer/audience/signature in APIs, and restrict tenant and sub-tenant admins with MFA."
evidence:
  - {id: "ev-001", claim: "Frontegg presents Frontegg on frontegg.com as its managed customer-identity and user-management platform.", source_url: "https://frontegg.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Frontegg documentation covers authentication, users and tenants, roles, hosted admin components, and SDK integration.", source_url: "https://frontegg.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Pay-as-you-go starts at $0/month for up to 7,500 monthly active users and 5 enterprise SSO/SCIM connections with no credit card; you are billed for users who log in, per official Frontegg pricing page. (accessed 2026-12-12).", "source_url": "https://frontegg.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Frontegg pricing page lists pay-as-you-go and subscription plans for its proprietary hosted customer-identity platform."
    source_url: "https://frontegg.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Frontegg pricing, MAU limits, and plan-gated features were not verified in this revision; check frontegg.com/pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect"]
  auth_methods: ["password", "social_login", "mfa", "enterprise_sso"]
---

# Frontegg

## Overview
Frontegg is a managed customer identity platform for B2B SaaS. Applications delegate authentication to Frontegg tenants and embed hosted components for sign-in, user management, roles, and tenant administration, while Frontegg operates the identity infrastructure.

## When to use
- B2B SaaS products needing auth plus a ready-made admin portal for tenant users.
- Teams that want hosted identity components instead of building user-management UI.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Self-hosted identity stores or offline auth requirements.
- Minimal token needs better served by an embedded self-hosted library.

## Installation and setup
Create a Frontegg application, then install the React SDK (other framework SDKs follow the same pattern):

```bash
npm install @frontegg/react
```

## Configuration and usage
Wrap the app with the Frontegg provider using your tenant credentials:

```tsx
import { FronteggProvider } from "@frontegg/react";

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <FronteggProvider
      contextOptions={{
        baseUrl: "https://app.frontegg.com",
        clientId: process.env.NEXT_PUBLIC_FRONTEGG_CLIENT_ID ?? "",
      }}
    >
      {children}
    </FronteggProvider>
  );
}
```

## Limitations and trade-offs
- Hosted components and policies are tenant- and plan-bound, limiting deep customisation.
- Per-user pricing can dominate cost at large consumer scale.
- Migration means re-homing users, tenants, and roles into the new provider.

## Security and trust
- Keep Frontegg API keys server-side, validate JWT issuer/audience/signature in APIs, and restrict tenant and sub-tenant admins with MFA.
- Verify webhook signatures and scope management API keys per environment.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Frontegg is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Frontegg release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Frontegg presents Frontegg on frontegg.com as its managed customer-identity and user-management platform. | https://frontegg.com | 2026-12-11 |
| `ev-002` | Official Frontegg documentation covers authentication, users and tenants, roles, hosted admin components, and SDK integration. | https://frontegg.com/docs | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Frontegg pricing, MAU limits, and plan-gated features were not verified in this revision; check frontegg.com/pricing.
