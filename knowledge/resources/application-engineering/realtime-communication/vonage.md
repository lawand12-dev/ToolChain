---
schema_version: "2.0.0"
id: "tech:vonage"
record_revision: 1
kind: "cloud_service"
name: "Vonage"
aliases: ["Vonage API", "Nexmo"]
summary: "Managed communications API platform providing voice, SMS, messaging, video, and number services through REST APIs, SDKs, and webhooks."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "free-tier"]
maintainer: {name: "Vonage", type: "company", url: "https://www.vonage.com"}
links: {official_site: "https://www.vonage.com", documentation: "https://developer.vonage.com/en/documentation", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Vonage communications APIs are usage based; current per-product rates, limits, and number costs were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Usage-based per message by channel: SMS $0.0086 per sent message / $0.00691 per received message plus carrier/platform fees; WhatsApp charged per delivered message.'
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Vonage is a continuously updated managed platform; APIs, numbers, and compliance rules change by product."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Adding programmatic voice calls, SMS/messaging, phone numbers, or video sessions to an application without operating telecom/media infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Products that need Vonage REST APIs, SDKs, number provisioning, and webhook events from server-side code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Self-hosted or air-gapped telephony/media requirements where a managed CPaaS cannot be used.", evidence_ids: ["ev-002"]}
    - {statement: "Applications needing full control of their own WebRTC SFU rather than Vonage's managed video/voice products.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vonage removes telecom operations, but pricing, numbers, recording, and compliance are governed by vendor plans and regions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:twilio", relation: "alternative_to", status: "conditional", conditions: "Twilio provides managed voice, messaging, and communications APIs; Vonage API provides Vonage's managed voice, SMS, messaging, and video products.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_vonage", "vonage_api_credentials"]
  trust_notes: "Keep Vonage API key/secret and JWT signing keys server-side, validate webhook signatures, and never embed account credentials in clients."
evidence:
  - {id: "ev-001", claim: "Vonage presents Vonage at vonage.com as its communications platform for voice, messaging, video, and related API products.", source_url: "https://www.vonage.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Vonage developer documentation covers Voice, SMS, Messaging, Video, numbers, authentication, SDKs, and webhooks.", source_url: "https://developer.vonage.com/en/documentation", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:vonage: license.spdx (source: https://www.vonage.com/pricing/).'
    source_url: https://www.vonage.com/pricing/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:vonage: pricing.tiers (source: https://www.vonage.com/communications-apis/messages/pricing/).'
    source_url: https://www.vonage.com/communications-apis/messages/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Vonage pricing per product, number availability, and compliance certifications were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Webhooks", "Voice API", "Video API", "Messaging APIs"]
  auth_methods: ["API key and secret", "JWT"]
---

# Vonage

## Overview
The Vonage API is the developer surface of Vonage's managed communications platform (formerly Nexmo). Applications send SMS and messages, place/receive voice calls, provision numbers, and run video sessions through REST APIs and SDKs, while Vonage operates carrier, media, and number infrastructure.

## When to use
- Programmatic SMS, voice, messaging, or video features inside a product.
- Number provisioning and webhook-driven call/message flows.

## When to avoid
- Self-hosted media/telecom or fully offline calling requirements.
- Own-SFU WebRTC architectures (compare LiveKit/mediasoup) instead of managed products.

## Installation and setup
Create a Vonage application and store its API credentials in server environment variables:
```bash
# Create an app in the Vonage developer portal; keep API key/secret in server env vars, never in browser code.
```

## Configuration and usage
Send an SMS from a server handler:

```typescript
await fetch("https://rest.nexmo.com/sms/json", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    api_key: process.env.VONAGE_API_KEY,
    api_secret: process.env.VONAGE_API_SECRET,
    from: "MyApp", text: "Hello from Vonage", to: "15551234567",
  }),
});
```

## Limitations and trade-offs
- Per-product pricing and number/region availability govern voice, SMS, and video features.
- Managed media/recording choices are constrained by Vonage product rules.
- Credential scopes, webhooks, and deprecations must be tracked as Vonage evolves APIs.

## Security and trust
- Keep Vonage secrets server-side and sign voice/video tokens only after authorizing the user.
- Validate Vonage webhook signatures before acting on event payloads.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Vonage is continuously updated SaaS with versioned SDKs; pin SDK versions and follow Vonage release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Vonage presents Vonage at vonage.com as its communications platform for voice, messaging, video, and related API products. | https://www.vonage.com | 2026-12-11 |
| `ev-002` | Official Vonage developer documentation covers Voice, SMS, Messaging, Video, numbers, authentication, SDKs, and webhooks. | https://developer.vonage.com/en/documentation | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Vonage pricing per product, number availability, and compliance certifications were not verified here.
