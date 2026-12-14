---
schema_version: "2.0.0"
id: "tech:logto"
record_revision: 1
kind: "cloud_service"
name: "Logto"
aliases: ["Logto Cloud"]
summary: "Open-source-first customer identity platform offered as Logto Cloud or self-hosted, providing OIDC login, organizations, RBAC, and MFA."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["self-hosted", "managed-saas", "auth", "security", "api-first", "typescript"]
maintainer: {name: "Logto", type: "company", url: "https://logto.io"}
external_ids: {github_repo: "logto-io/logto"}
links: {official_site: "https://logto.io", documentation: "https://docs.logto.io/", repository: "https://github.com/logto-io/logto", changelog: null, pricing: "https://logto.io/pricing", security_advisories: null}
license:
  spdx: "MPL-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Logto Cloud offers free and paid plans; confirm current Logto pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0/mo: up to 50,000 MAU, 50K tokens, user authentication, machine-to-machine; no credit card required'
    - name: Pro
      price_usd_month: 24
      summary: 'From $24/mo: 50K free tokens then usage-billed, unlimited MAU/applications, custom claims/user impersonation, premium features per comparison table'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing, no fixed monthly price shown: expanded MAU and token limits, unlimited applications, premium support, dedicated solution engineer, SLA, console SSO, custom token claims, tenant members at extra cost'
platforms: ["cloud", "linux", "browser"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-core model: Logto Cloud is proprietary SaaS while a self-hostable core exists; license for cloud parts is recorded as unknown here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.47.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You want consumer identity (OIDC login, organizations, RBAC, MFA/passkeys) from Logto Cloud or self-hosting.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer an open-core identity platform with modern SDKs over legacy IAM products.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require fully open-source licensing guarantees for every cloud feature.", evidence_ids: ["ev-002"]}
    - {statement: "You want auth embedded as a library in your own database.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Logto balances cloud convenience and self-hosting, but cloud features/pricing are vendor-governed.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is managed SaaS identity; Logto offers cloud plus self-hostable core.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk and Logto are both developer-first customer identity platforms with different hosting models.", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Protect Logto tenant/console admins with MFA, scope API resources minimally, and validate iss/aud/signature/expiry on every token."
evidence:
  - {id: "ev-001", claim: "Logto presents Logto Cloud and self-hostable customer identity on logto.io as its official product site.", source_url: "https://logto.io", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Logto documentation covers getting started, authentication flows, organizations/RBAC, and SDK integration.", source_url: "https://docs.logto.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms logto-io/logto license MPL-2.0 (accessed 2026-12-12).","source_url":"https://github.com/logto-io/logto/releases/latest","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:logto: pricing.tiers (source: https://logto.io/pricing).'
    source_url: https://logto.io/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:logto: versions.latest_stable (source: https://github.com/logto-io/logto/releases/tag/v1.47.0).'
    source_url: https://github.com/logto-io/logto/releases/tag/v1.47.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version was not verified in this revision; check official Logto releases."
  - "Logto Cloud pricing, MAU limits, and the open-core/proprietary feature boundary were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect"]
  auth_methods: ["password", "social_login", "passwordless", "mfa", "passkeys", "enterprise_sso"]
---

# Logto

## Overview
Logto is a customer identity platform for OIDC-based login with organizations, role-based access control, MFA/passkeys, and social/enterprise connections. It is offered as Logto Cloud SaaS and as a self-hostable open-core deployment; cloud-part licensing is recorded as unknown in this record.

## When to use
- Consumer apps wanting modern hosted identity with an open-core/self-host option.
- Multi-tenant products needing organizations and RBAC.

## When to avoid
- Workloads requiring audited open-source licensing for all cloud features.
- Embedded library auth inside your own database.

## Installation and setup
Create a Logto Cloud tenant, or self-host the core with Docker; for a web app install an SDK:

```bash
npm install @logto/react
```

## Configuration and usage
Wrap your app with the Logto provider:

```tsx
import { LogtoProvider } from "@logto/react";

const config = { endpoint: "https://<tenant>.logto.io", appId: "<app-id>" };

export default function App() {
  return <LogtoProvider config={config}>{/* app */}</LogtoProvider>;
}
```

## Limitations and trade-offs
- Logto balances cloud convenience and self-hosting, but cloud features/pricing are vendor-governed.
- Cloud feature set and pricing are vendor-controlled.
- Self-hosting makes you responsible for operating the identity service.

## Security and trust
- Protect Logto tenant/console admins with MFA, scope API resources minimally, and validate iss/aud/signature/expiry on every token.
- Lock down console admins with MFA, scope API resources least-privilege, and validate tokens (iss/aud/signature/expiry) server-side.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Logto Cloud is continuously updated; pin SDK versions and follow Logto changelogs.
- Exact latest-stable versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Logto presents Logto Cloud and self-hostable customer identity on logto.io as its official product site. | https://logto.io | 2026-12-11 |
| `ev-002` | Official Logto documentation covers getting started, authentication flows, organizations/RBAC, and SDK integration. | https://docs.logto.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official Logto releases. Logto Cloud pricing, MAU limits, and the open-core/proprietary feature boundary were not verified in this revision.
