---
schema_version: "2.0.0"
id: "tech:descope"
record_revision: 2
kind: "cloud_service"
name: "Descope"
aliases: ["Descope Auth"]
summary: "Descope is a managed customer-auth platform providing passwordless login, passkeys, social/enterprise SSO, MFA, and embeddable auth components via APIs and SDKs."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security"]
maintainer: {name: "Descope", type: "company", url: "https://www.descope.com"}
links: {official_site: "https://www.descope.com", documentation: "https://docs.descope.com/", repository: null, changelog: null, pricing: "https://www.descope.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted auth SaaS with free and paid plans; confirm current Descope pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free Forever
      price_usd_month: 0
      summary: '$0: 7,500 MAUs, 10 tenants, 3 SSO connections, 1 federated app (OIDC), 10K M2M exchanges, 2K MACs/MATKs; all auth methods, RBAC, MFA/step-up, secure sessions, 99% SLA; no overages — upgrade required'
    - name: Pro
      price_usd_month: 249
      summary: 'Starts $249/mo billed annually + usage overages (extra MAU $0.05, tenant $1, SSO conn. $50): 10K MAUs, 35 tenants, 5 SSO, 2 federated apps, custom domain, 99.99% SLA, web/email support'
    - name: Growth
      price_usd_month: 799
      summary: 'Starts $799/mo billed annually + usage: 25K MAUs, 100 tenants, 10 SSO, unlimited federated apps, 500 test users, 1M anonymous users, SCIM, Admin Portal, HIPAA BAA, FedRAMP High add-on'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing via Contact Us/speak with sales, no fixed monthly price shown: everything in Growth plus tiered discounts, premium support add-on, dedicated CS engineer, custom deployments, unlimited test users, unlimited anonymous users'
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Descope is a managed SaaS; SDKs and plan-gated features change over time."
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
    - {statement: "You want passwordless/passkey auth UI and flows embedded in minutes without operating an identity server.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs Descope flows/components across web/mobile with centralised session and MFA policy.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting or storing all user records in your own database under a self-hosted library.", evidence_ids: ["ev-002"]}
    - {statement: "You expect very high MAU volume where hosted per-user SaaS billing becomes the dominant cost.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Descope removes auth-UI and flow operations, but user data and pricing remain governed by the vendor project and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is the alternative managed auth SaaS with drop-in components and per-MAU pricing.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", conditions: "Both are managed customer-authentication platforms; Descope emphasizes embeddable passwordless components while Auth0 is a broader identity platform.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:okta", relation: "alternative_to", conditions: "Descope targets developer-integrated customer auth, while Okta targets enterprise workforce and customer identity at larger scale.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_descope_project", "api_secret"]
  trust_notes: "Keep Descope project secrets server-side, verify session-token signatures on APIs, and scope management keys minimally."
evidence:
  - {id: "ev-001", claim: "Descope presents Descope on descope.com as its managed customer authentication platform.", source_url: "https://www.descope.com/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Descope documentation covers passwordless/passkey flows, components, session tokens, SSO, and SDK integration.", source_url: "https://docs.descope.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Descope pricing page lists plans and pricing for the managed customer-authentication platform."
    source_url: "https://www.descope.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Descope pricing, MAU limits, and plan-gated features were not verified in this revision; check descope.com/pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Webhooks"]
  auth_methods: ["passwordless", "passkeys", "social_login", "enterprise_sso", "mfa"]
  free_tier_limits: null
  data_portability: "Users can be exported via APIs; hosted user directory and flows are vendor-managed."
---

# Descope

## Overview
Descope is a managed customer-authentication platform. It provides embeddable auth components and APIs for passwordless login, passkeys, social and enterprise SSO, MFA, and user management, so applications consume sessions/tokens instead of operating their own identity database.

## When to use
- You want passwordless/passkey auth UI and flows embedded in minutes without operating an identity server.
- Your app needs Descope flows/components across web/mobile with centralised session and MFA policy.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You require self-hosting or storing all user records in your own database under a self-hosted library.
- You expect very high MAU volume where hosted per-user SaaS billing becomes the dominant cost.

## Installation and setup
Create a Descope project, then install the SDK for your stack:

```bash
npm install @descope/react-sdk
```

## Configuration and usage
```tsx
import { Descope } from '@descope/react-sdk';

export function LoginPage() {
  return <Descope projectId="P<your-project-id>" />;
}
```

## Limitations and trade-offs
- Descope removes auth-UI and flow operations, but user data and pricing remain governed by the vendor project and plan.
- User profiles live in Descope's hosted directory; joining them to application data means syncing IDs/events.
- Plan-gated features and per-MAU pricing must be modelled before consumer-scale launch.

## Security and trust
- Keep Descope project secrets server-side, verify session-token signatures on APIs, and scope management keys minimally.
- Never expose management secrets to browsers, verify Descope session tokens server-side, and restrict webhook/API keys by least privilege.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Descope is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Descope changelogs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Descope presents Descope on descope.com as its managed customer authentication platform. | https://www.descope.com/ | 2026-12-11 |
| `ev-002` | Official Descope documentation covers passwordless/passkey flows, components, session tokens, SSO, and SDK integration. | https://docs.descope.com/ | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Descope pricing, MAU limits, and plan-gated features were not verified in this revision; check descope.com/pricing.
