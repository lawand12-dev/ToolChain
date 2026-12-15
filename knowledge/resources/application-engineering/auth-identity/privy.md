---
schema_version: "2.0.0"
id: "tech:privy"
record_revision: 2
kind: "cloud_service"
name: "Privy"
aliases: ["Privy Auth"]
summary: "Managed embedded authentication and wallet platform providing email, social, passkey, and wallet login with user accounts and server-side verification APIs."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security"]
maintainer: {name: "Privy", type: "company", url: "https://privy.io"}
links: {official_site: "https://privy.io", documentation: "https://docs.privy.io", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted auth and wallet pricing is plan- and usage-based; current tiers, MAU limits, and wallet fees were not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free monthly plan; 0–499 MAU, with 50K signatures and $1M transaction volume free every month.
    - name: Core
      price_usd_month: 299
      summary: $299/month; 500–2,499 MAU.
    - name: Scale
      price_usd_month: 499
      summary: $499/month; 2,500–9,999 MAU.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing per transaction or transacting wallet; signature-based pricing as low as $0.001/signature.
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Privy is a continuously updated managed SaaS; login methods, wallet features, and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your app needs embedded auth plus embedded wallets for email, social, passkey, and external wallet users in one hosted platform.", evidence_ids: ["ev-002"]}
    - {statement: "You want Privy SDKs and server verification APIs instead of building wallet linking, recovery, and session handling yourself.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the identity and wallet infrastructure inside your own network.", evidence_ids: ["ev-002"]}
    - {statement: "Your purchase is enterprise workforce SSO/SCIM rather than consumer embedded auth and wallets.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Privy removes embedded-auth and wallet operations, but accounts, wallets, customization, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dynamic", relation: "alternative_to", status: "conditional", conditions: "Dynamic is a wallet-centric login platform; Privy bundles embedded auth, linked wallets, and server wallets in one product.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is a general hosted identity platform with drop-in components; Privy emphasizes embedded wallets alongside auth.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a general hosted identity platform; Privy bundles embedded authentication with wallet login and embedded wallets.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_privy", "privy_app_credentials"]
  trust_notes: "Keep Privy app secrets server-side, verify Privy access tokens and linked-wallet signatures server-side, and never trust client-supplied wallet addresses as proof of account ownership."
evidence:
  - {id: "ev-001", claim: "Privy presents Privy at privy.io as its managed embedded authentication and wallet platform for applications.", source_url: "https://privy.io", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Privy documentation covers built-in authentication methods including email, SMS, passkeys, OAuth, and wallet login.", source_url: "https://docs.privy.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Privy site presents Privy as a managed embedded authentication and wallet platform for applications."
    source_url: "https://privy.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:privy: pricing.tiers (source: https://www.privy.io/pricing).'
    source_url: https://www.privy.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Privy pricing, MAU limits, and plan-gated wallet features were not verified in this revision; check privy.io pricing."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Client SDKs"]
  auth_methods: ["email_login", "sms_login", "passkeys", "oauth_social", "wallet_login"]
---

# Privy

## Overview
Privy is a managed embedded authentication and wallet platform.
Users sign in with email, SMS, passkeys, social OAuth, or external wallets.
Privy creates embedded wallets for users who arrive without one.
Server APIs manage users, linked accounts, and wallet operations.
Developers integrate React and mobile SDKs plus backend verification.
It targets consumer and Web3 applications needing unified accounts.

## When to use
- Apps blending social/email login with Web3 wallet onboarding.
- Products wanting embedded wallets without custody engineering.
- Teams needing server wallet APIs for controlled on-chain actions.
- Consumer flows where one vendor account model simplifies linking.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Self-hosted identity or disconnected authentication requirements.
- Workforce IAM purchases driven by SAML federation and SCIM.
- Products requiring users to self-custody admin keys for treasury.
- Offline-first apps that must log in without network access.

## Installation and setup
Create a Privy app, copy its app ID, then install the React SDK:

```bash
npm install @privy-io/react-auth
```

## Configuration and usage
Wrap your app with the Privy provider and allowed login methods:

```tsx
import { PrivyProvider } from "@privy-io/react-auth";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? ""}
      config={{
        loginMethods: ["email", "google", "wallet"],
        appearance: { theme: "dark" },
      }}
    >
      {children}
    </PrivyProvider>
  );
}
```

Verify Privy access tokens server-side before creating app sessions.

## Limitations and trade-offs
- Embedded wallet custody and recovery are vendor-mediated by design.
- Customization, limits, and features are plan- and tenant-bound.
- Migration means re-homing users, links, and wallet mappings.
- Per-user pricing can dominate cost at large consumer scale.

## Security and trust
- Keep Privy app secrets server-side; app IDs alone are not credentials.
- Verify access tokens and wallet signatures on the server every time.
- Review embedded-wallet recovery flows against your threat model.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Privy is a continuously updated SaaS with versioned SDKs.
- Pin SDK versions and follow Privy release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.
- Re-test login and wallet flows after SDK and dashboard changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Privy presents its managed embedded auth and wallets at privy.io. | https://privy.io | 2026-12-11 |
| `ev-002` | Privy docs cover email, SMS, passkey, OAuth, and wallet login. | https://docs.privy.io | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Privy pricing, MAU limits, and plan-gated wallet features were not verified in this revision; check privy.io pricing.
