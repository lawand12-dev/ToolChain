---
schema_version: "2.0.0"
id: "tech:workos"
record_revision: 2
kind: "cloud_service"
name: "WorkOS"
aliases: []
summary: "Managed enterprise identity platform providing SSO, directory sync, MFA, and user management APIs for B2B SaaS applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security"]
maintainer: {name: "WorkOS", type: "company", url: "https://workos.com"}
links: {official_site: "https://workos.com", documentation: "https://workos.com/docs", repository: null, changelog: null, pricing: "https://workos.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted identity pricing is plan- and usage-based; confirm current WorkOS pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Pay as You Go
      price_usd_month: null
      summary: Usage-based; automatic volume discounts.
    - name: Annual Credits
      price_usd_month: null
      summary: Custom pricing; annual pre-pay credits with discounts.
    - name: First 1M MAUs
      price_usd_month: 0
      summary: Free for the first 1 million monthly active users.
    - name: Each additional 1M MAUs
      price_usd_month: null
      summary: $2,500 per additional 1 million monthly active users.
    - name: Per 50K additional checks
      price_usd_month: null
      summary: $100 per 50,000 additional checks.
    - name: Standard (Free)
      price_usd_month: 0
      summary: Free support plan.
    - name: Scale ($1,000/mo)
      price_usd_month: 1000
      summary: $1,000 per month; includes video call support and technical onboarding guidance. P1 response time is 1 business hour and P2 is 3 business hours.
    - name: Enterprise (Custom)
      price_usd_month: null
      summary: Custom pricing; includes dedicated technical account management, quarterly architecture reviews, end-user configuration support, and 24×7×365 response time SLAs.
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "WorkOS is a continuously updated managed identity SaaS; features and pricing change by plan."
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
    - {statement: "Your B2B SaaS needs enterprise SSO, directory sync, and organization user management without building an identity platform.", evidence_ids: ["ev-002"]}
    - {statement: "Enterprise customers require SAML/OIDC federation, SCIM provisioning, and audit-ready admin APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the identity store inside your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You only need embedded auth tables in your database via a self-hosted library at consumer scale.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "WorkOS removes enterprise identity operations, but user data, customisation, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:okta", relation: "alternative_to", status: "conditional", conditions: "Okta is a broad enterprise identity cloud; WorkOS targets developer-integrated B2B SaaS enterprise SSO and directories.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a general managed identity platform; WorkOS emphasizes enterprise-ready SSO and directory sync for B2B apps.", evidence_ids: ["ev-002"]}
  - target_id: "tech:clerk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Clerk is a developer-first hosted auth platform while WorkOS emphasizes enterprise SSO and directory sync."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_workos_tenant", "api_key"]
  trust_notes: "Keep WorkOS API keys server-side, scope environment keys minimally, and validate session tokens and webhook signatures on every integration."
evidence:
  - {id: "ev-001", claim: "WorkOS presents WorkOS on workos.com as its managed enterprise identity platform for applications.", source_url: "https://workos.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WorkOS documentation covers AuthKit, SSO connections, directory sync, organizations, users, and SDK integrations.", source_url: "https://workos.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: AuthKit pricing: first 1M MAUs free, each additional 1M MAUs $2,500/mo; staging free, only production billed, per official pricing page. (accessed 2026-12-12).", "source_url": "https://workos.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official WorkOS pricing page describes pricing for AuthKit and enterprise identity features for B2B applications."
    source_url: "https://workos.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "WorkOS pricing, MAU/action limits, and plan-gated features were not verified in this revision; check workos.com/pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect", "SCIM"]
  auth_methods: ["enterprise_sso", "directory_sync", "mfa", "social_login"]
---

# WorkOS

## Overview
WorkOS is a managed identity platform aimed at B2B SaaS applications. Developers integrate WorkOS AuthKit and APIs for enterprise SSO, directory sync, organizations, and user management, while WorkOS operates the hosted identity infrastructure and federation plumbing.

## When to use
- B2B products whose enterprise customers require SSO and directory provisioning.
- Teams wanting hosted identity APIs instead of maintaining SAML/SCIM stacks.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Self-hosted identity stores or disconnected deployments.
- Pure consumer auth where enterprise federation is not needed.

## Installation and setup
Create a WorkOS application and API key, then install the SDK for your stack:

```bash
npm install @workos-inc/node
```

## Configuration and usage
Initialize the client server-side and build an AuthKit authorization URL:

```typescript
import { WorkOS } from "@workos-inc/node";

const workos = new WorkOS(process.env.WORKOS_API_KEY ?? "");
const url = workos.userManagement.getAuthorizationUrl({
  provider: "authkit",
  clientId: process.env.WORKOS_CLIENT_ID ?? "",
  redirectUri: "http://localhost:3000/callback",
});
```

## Limitations and trade-offs
- Customisation, hosting, and feature availability are plan- and tenant-bound.
- Migration means re-homing users, connections, and directory mappings.
- Per-user pricing can dominate cost at large consumer scale.

## Security and trust
- Keep WorkOS API keys server-side, scope environment keys minimally, and validate session tokens and webhook signatures on every integration.
- Restrict tenant admins, rotate API keys, and verify JWT issuer, audience, signature, and expiry in protected APIs.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- WorkOS is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow WorkOS release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | WorkOS presents WorkOS on workos.com as its managed enterprise identity platform for applications. | https://workos.com | 2026-12-11 |
| `ev-002` | Official WorkOS documentation covers AuthKit, SSO connections, directory sync, organizations, users, and SDK integrations. | https://workos.com/docs | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. WorkOS pricing, MAU/action limits, and plan-gated features were not verified in this revision; check workos.com/pricing.
