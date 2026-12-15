---
schema_version: "2.0.0"
id: "tech:magic"
record_revision: 2
kind: "cloud_service"
name: "Magic"
aliases: ["Magic (passwordless auth)", "Magic Labs"]
summary: "Managed passwordless authentication service providing email and social login plus embedded wallets through SDKs so apps avoid storing passwords."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["managed-saas", "auth", "api-first", "security"]
maintainer: {name: "Magic", type: "company", url: "https://magic.link"}
links: {official_site: "https://magic.link", documentation: "https://docs.magic.link", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted passwordless auth pricing is plan- and usage-based; current tiers, MAU limits, and wallet fees were not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: $0/mo; includes 1,000 Monthly Active Wallets and 50,000 signatures; additional usage is $0.045 per MAW and $0.005 per signature.
    - name: Startup
      price_usd_month: 99
      summary: $99/mo; includes 2,500 Monthly Active Wallets and 50,000 signatures; additional usage is $0.04 per MAW and $0.005 per signature; up to 5 team seats.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; define Monthly Active Wallets and design a plan to fit organizational needs; contact sales for signature limits and pricing.
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Magic is a continuously updated managed SaaS; SDKs, login methods, and pricing change by plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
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
    - {statement: "Your consumer app needs passwordless email or social login and embedded wallets without operating an identity service.", evidence_ids: ["ev-002"]}
    - {statement: "You want Magic SDKs and hosted flows instead of building magic-link, OTP, and wallet key handling yourself.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the identity store or disconnected offline authentication inside your own network.", evidence_ids: ["ev-002"]}
    - {statement: "Your enterprise customers require SAML federation and SCIM provisioning as the primary purchase driver.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Magic removes password and wallet operations, but user identity, customization, and cost are governed by the vendor tenant and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:stytch", relation: "alternative_to", status: "conditional", conditions: "Stytch emphasizes passwordless consumer auth APIs; Magic additionally bundles embedded wallets and Web3 onboarding.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is a developer-first hosted identity platform with drop-in components; Magic emphasizes passwordless login and embedded wallets.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Both are managed authentication platforms; Magic focuses on passwordless login and embedded wallets.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_magic", "magic_api_key"]
  trust_notes: "Keep Magic secret keys server-side, publish only publishable keys in clients, and verify Magic user tokens (DID/token claims) server-side on every protected request."
evidence:
  - {id: "ev-001", claim: "Magic presents Magic at magic.link as its managed passwordless authentication platform for applications.", source_url: "https://magic.link", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Magic documentation covers passwordless login options, embedded wallets, authentication flows, and SDK integrations.", source_url: "https://docs.magic.link", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The official Magic site presents Magic as a managed passwordless authentication service with embedded wallets."
    source_url: "https://magic.link"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:magic: pricing.tiers (source: https://magic.link/pricing).'
    source_url: https://magic.link/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Magic pricing, MAU limits, and wallet/passkey feature availability by plan were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Client SDKs"]
  auth_methods: ["passwordless_email", "social_login", "wallet_login"]
---

# Magic

## Overview
Magic is a managed passwordless authentication platform.
Developers integrate Magic SDKs for email magic-link login and social login.
Embedded wallets let users transact without external wallet setup.
Magic operates the hosted identity and key infrastructure for tenants.
Server APIs verify Magic tokens issued to client sessions.
It targets consumer and Web3 applications more than workforce IAM.

## When to use
- Consumer apps wanting passwordless login without password storage.
- Web3 products needing embedded wallets for non-technical users.
- Prototypes needing hosted auth flows from client SDKs quickly.
- Teams that accept vendor-hosted identity for speed of launch.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Self-hosted or air-gapped identity requirements.
- Enterprise SSO/SCIM-led B2B purchases; WorkOS-style platforms fit better.
- Products requiring full control of cryptographic key custody.
- Offline-first apps that must authenticate without network access.

## Installation and setup
Create a Magic application and publishable key, then install the web SDK:

```bash
npm install magic-sdk
```

## Configuration and usage
Start a passwordless magic-link login from the browser SDK:

```typescript
import { Magic } from "magic-sdk";

const magic = new Magic(process.env.NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY ?? "");

await magic.auth.loginWithMagicLink({ email: "user@example.com" });
const user = await magic.user.getInfo();
```

Verify the resulting user token on your server before creating a session.
Never trust client-reported user IDs or emails without verification.

Server-side verification pattern (keep the secret key off the client):

```typescript
// Server only: verify the DID token Magic issued to the browser session.
const userInfo = await magic.admin.auth.getUserInfo(didToken);
if (!userInfo.email) throw new Error("Unverified Magic session");
await createAppSession(userInfo);
```

Treat the verified email or wallet address as the account identifier.
Revoke app sessions server-side when users disconnect or reset access.

## Limitations and trade-offs
- Customization, hosting, and features are plan- and tenant-bound.
- Migration means re-homing users and re-issuing sessions elsewhere.
- Per-user pricing can dominate cost at large consumer scale.
- Embedded wallet custody model must be reviewed for your threat model.

## Security and trust
- Keep Magic secret keys server-side; expose only publishable keys in clients.
- Verify Magic tokens server-side on every protected API request.
- Scope keys per environment and rotate them on staff changes.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Magic is a continuously updated SaaS with versioned client SDKs.
- Pin SDK versions and follow Magic release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.
- Re-test login flows after SDK upgrades; redirect URIs are tenant config.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Magic presents its managed passwordless auth platform at magic.link. | https://magic.link | 2026-12-11 |
| `ev-002` | Magic docs cover passwordless login, wallets, and SDK integrations. | https://docs.magic.link | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Magic pricing, MAU limits, and wallet/passkey feature availability by plan were not verified in this revision.
