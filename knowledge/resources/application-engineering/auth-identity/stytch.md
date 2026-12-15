---
schema_version: "2.0.0"
id: "tech:stytch"
record_revision: 2
kind: "cloud_service"
name: "Stytch"
aliases: ["Stytch Auth"]
summary: "Managed authentication API platform providing passwordless email/SMS login, passkeys, OAuth, SSO, and fraud/bot protection for applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "security", "api-first"]
maintainer: {name: "Stytch", type: "company", url: "https://stytch.com"}
external_ids: {}
links: {official_site: "https://stytch.com", documentation: "https://stytch.com/docs", repository: null, changelog: null, pricing: "https://stytch.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted SaaS with usage-based pricing; confirm current Stytch pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Pay as you go
      price_usd_month: 0
      summary: $0/month base price; usage-based charges apply. Includes 10,000 monthly active users and AI agents, unlimited organizations, 5 SSO or SCIM connections, and 1,000 M2M tokens; additional connections cost $125 each.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. Includes volume discounts and enterprise support, with unlimited organizations and SSO or SCIM connections.
platforms: ["cloud", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary managed SaaS; no open-source license is claimed in this record."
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
    - {statement: "You want hosted passwordless, passkey, social, and enterprise SSO auth via APIs/SDKs.", evidence_ids: ["ev-002"]}
    - {statement: "You value built-in fraud/bot protection and consumer identity operations handled by a vendor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting or control of the identity store in your own infrastructure/database.", evidence_ids: ["ev-002"]}
    - {statement: "You need a fully open-source identity stack.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Stytch removes auth operations, but user data, pricing, and features are governed by the vendor platform.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 and Stytch are both managed identity platforms with different product/philosophy emphasis.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is a developer-first hosted auth platform; Stytch emphasizes passwordless/auth APIs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:okta"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Okta is a broad enterprise identity cloud while Stytch emphasizes passwordless authentication APIs for developers."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Protect Stytch workspace/API keys as secrets, use least-privilege project keys, and validate sessions/tokens server-side."
evidence:
  - {id: "ev-001", claim: "Stytch presents its managed authentication platform on stytch.com as its official product site.", source_url: "https://stytch.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Stytch documentation covers passwordless, passkeys, OAuth/SSO, sessions, and SDK/API integration.", source_url: "https://stytch.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Stytch pricing page describes pricing for the managed passwordless authentication platform."
    source_url: "https://stytch.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version was not verified in this revision; check official Stytch docs/changelog."
  - "Stytch pricing, per-MAU limits, and plan-gated features were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect"]
  auth_methods: ["passwordless", "passkeys", "social_login", "enterprise_sso", "oauth", "mfa"]
---

# Stytch

## Overview
Stytch is a managed authentication platform providing passwordless email/SMS login, passkeys, social and enterprise SSO, sessions, and fraud/bot protection through APIs and client SDKs. It is proprietary SaaS with no self-hosted deployment.

## When to use
- Passwordless/passkey-first consumer auth handled by a vendor.
- Products wanting fraud/bot protection integrated with login.

## When to avoid
- Self-hosted-only or data-residency deployments.
- Open-source-only identity stacks.

## Installation and setup
There is nothing to self-host — create a Stytch project and install a client SDK:

```bash
npm install @stytch/vanilla-js
```

## Configuration and usage
Initialize the browser client in a Stytch project:

```typescript
import { StytchClient } from "@stytch/vanilla-js";

const client = new StytchClient("<public-token>");
await client.magicLinks.email.loginOrCreate({
  email: "user@example.com",
  login_magic_link_url: "https://app.example.com/authenticate",
});
```

## Limitations and trade-offs
- Stytch removes auth operations, but user data, pricing, and features are governed by the vendor platform.
- Vendor-managed user data and pricing; migration means re-homing users/sessions.
- No self-hosted deployment option.

## Security and trust
- Protect Stytch workspace/API keys as secrets, use least-privilege project keys, and validate sessions/tokens server-side.
- Keep secret API keys server-side only, scope project credentials minimally, and validate sessions on every mutation.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Stytch is a continuously updated SaaS; pin SDK versions and follow Stytch changelogs.
- Exact latest-stable versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Stytch presents its managed authentication platform on stytch.com as its official product site. | https://stytch.com | 2026-12-11 |
| `ev-002` | Official Stytch documentation covers passwordless, passkeys, OAuth/SSO, sessions, and SDK/API integration. | https://stytch.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable version was not verified in this revision; check official Stytch docs/changelog. Stytch pricing, per-MAU limits, and plan-gated features were not verified in this revision.
