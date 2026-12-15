---
schema_version: "2.0.0"
id: "tech:dynamic"
record_revision: 2
kind: "cloud_service"
name: "Dynamic"
aliases: ["Dynamic Labs", "Dynamic.xyz"]
summary: "Managed wallet-based authentication platform providing wallet, email, and social login with user profiles and developer SDKs for consumer and Web3 apps."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security"]
maintainer: {name: "Dynamic", type: "company", url: "https://www.dynamic.xyz"}
links: {official_site: "https://www.dynamic.xyz", documentation: "https://docs.dynamic.xyz", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted wallet-auth pricing is plan- and usage-based; current tiers, MAU limits, and embedded-wallet fees were not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Growth
      price_usd_month: 249
      summary: $249/month for up to 5,000 monthly active users (MAUs); each MAU beyond 5,000 costs an additional $0.05. Core platform features, Community Slack support, and rate limits apply.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes full access to the Dynamic platform, enterprise features and products, dedicated technical support, service uptime guarantees, transaction options, and bundle discounts.
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Dynamic is a continuously updated managed SaaS; supported wallets, chains, and pricing change by plan and release."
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
    - {statement: "Your Web3 or consumer app needs wallet-first login plus email/social fallback without building wallet detection and linking.", evidence_ids: ["ev-002"]}
    - {statement: "You want Dynamic SDKs and a hosted dashboard for user profiles, verified wallets, and embedded wallet onboarding.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting authentication or fully offline wallet verification inside your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your users never touch wallets and you only need conventional email/password identity with enterprise federation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Dynamic removes wallet-auth operations and onboarding friction, but accounts, wallets, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:privy", relation: "alternative_to", status: "conditional", conditions: "Privy bundles embedded auth and server wallets; Dynamic centers wallet-based login with broad wallet and ecosystem support.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is a general hosted identity platform; Dynamic specializes in wallet authentication and Web3 onboarding.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a broad hosted identity platform; Dynamic instead centres wallet-based authentication.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_dynamic", "dynamic_environment_id"]
  trust_notes: "Verify Dynamic JWTs and wallet signatures server-side with the Dynamic public keys, scope environment IDs per app, and never trust a client-claimed wallet address without signature proof."
evidence:
  - {id: "ev-001", claim: "Dynamic presents Dynamic at dynamic.xyz as its managed wallet authentication platform for applications.", source_url: "https://www.dynamic.xyz", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Dynamic documentation covers wallet and embedded-wallet login, user management, and SDK integrations.", source_url: "https://docs.dynamic.xyz", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Dynamic site presents its managed wallet authentication platform offered under proprietary service terms."
    source_url: "https://www.dynamic.xyz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:dynamic: pricing.tiers (source: https://www.fireblocks.com/dynamic-pricing).'
    source_url: https://www.fireblocks.com/dynamic-pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Dynamic pricing, MAU limits, and plan-gated wallet or chain features were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Client SDKs"]
  auth_methods: ["wallet_login", "email_login", "social_login"]
---

# Dynamic

## Overview
Dynamic is a managed wallet-based authentication platform.
Users connect external wallets or sign in with email and social providers.
Dynamic creates and links verified user profiles across login methods.
Embedded wallets onboard users who do not yet own a wallet.
Developers integrate web and mobile SDKs plus server JWT verification.
It targets consumer, NFT, gaming, and Web3 applications.

## When to use
- Web3 apps where wallet connection is the primary sign-in method.
- Products needing email/social fallback for wallet-less users.
- Teams wanting hosted wallet detection, linking, and user profiles.
- Apps adding embedded wallets for first-transaction onboarding.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Self-hosted or air-gapped authentication requirements.
- Non-Web3 workforce identity driven by SAML and SCIM contracts.
- Products whose users must never interact with wallet concepts.
- Offline flows that cannot reach Dynamic or a wallet signer.

## Installation and setup
Create a Dynamic project and environment ID, then install the React SDK:

```bash
npm install @dynamic-labs/sdk-react-core
```

## Configuration and usage
Wrap your app with the Dynamic provider and your environment ID:

```tsx
import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DynamicContextProvider
      settings={{
        environmentId: process.env.NEXT_PUBLIC_DYNAMIC_ENVIRONMENT_ID ?? "",
      }}
    >
      {children}
    </DynamicContextProvider>
  );
}
```

Verify Dynamic JWTs server-side before trusting linked wallets.

## Limitations and trade-offs
- Wallet support, chains, and customization are plan- and release-bound.
- Migration means re-homing users, verified wallets, and sessions.
- Embedded wallet custody must be reviewed for your threat model.
- Per-user pricing can dominate cost at large consumer scale.

## Security and trust
- Keep server verification secrets server-side; environment IDs are identifiers.
- Verify JWT issuer, audience, signature, and expiry on every request.
- Require wallet signature proof before linking an address to a user.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Dynamic is a continuously updated SaaS with versioned SDKs.
- Pin SDK versions and follow Dynamic release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.
- Re-test wallet flows after SDK upgrades; wallet support changes often.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Dynamic presents its wallet auth platform at dynamic.xyz. | https://www.dynamic.xyz | 2026-12-11 |
| `ev-002` | Dynamic docs cover wallet login, embedded wallets, and SDKs. | https://docs.dynamic.xyz | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Dynamic pricing, MAU limits, and plan-gated wallet or chain features were not verified in this revision.
