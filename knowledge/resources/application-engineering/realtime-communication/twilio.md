---
schema_version: "2.0.0"
id: "tech:twilio"
record_revision: 2
kind: "cloud_service"
name: "Twilio"
aliases: ["Twilio Communications Platform"]
summary: "Managed communications platform API providing voice calls, SMS and messaging, video, email, and verification channels through cloud APIs and SDKs."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "security"]
maintainer: {name: "Twilio", type: "company", url: "https://www.twilio.com"}
links: {official_site: "https://www.twilio.com", documentation: "https://www.twilio.com/docs", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted communications pricing is usage-based per channel, country, and number; current rates and limits were not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay-as-you-go starting rates: messaging from $0.0083 per message sent/received, WhatsApp from $0.005/message, voice from $0.014/min to make a call (prices vary by use case).'
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Twilio is a continuously updated managed platform; channels, rates, and compliance rules change by product and country."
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
    - {statement: "Your app needs programmable voice, SMS, WhatsApp, email, or video communications without operating telephony infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You need Twilio Verify, number provisioning, webhooks, and media handling from hosted APIs and SDKs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the communications stack or fully offline calling and messaging.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload is only data pub/sub messaging with no telephony, numbering, or media channels.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Twilio removes carrier, numbering, and media operations, but cost, compliance, and data handling are governed by vendor plans and regions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:agora", relation: "alternative_to", status: "conditional", conditions: "Agora focuses on hosted RTC audio/video; Twilio additionally covers telephony, SMS, numbering, and verification.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "LiveKit provides WebRTC media infrastructure you can self-host or use hosted; Twilio bundles broader communications channels.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vonage"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Vonage provides communications APIs for voice and messaging similar to Twilio's hosted platform."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_twilio", "twilio_auth_credentials"]
  trust_notes: "Keep Twilio Auth Tokens server-side never in clients, validate webhook signatures on every Twilio callback, and scope API keys per application."
evidence:
  - {id: "ev-001", claim: "Twilio presents Twilio at twilio.com as its managed customer-engagement communications platform for applications.", source_url: "https://www.twilio.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Twilio documentation covers voice, messaging, video, email, verify, numbers, webhooks, and client SDKs.", source_url: "https://www.twilio.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Twilio site presents its managed communications platform for voice, messaging, and email APIs."
    source_url: "https://www.twilio.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:twilio: pricing.tiers (source: https://www.twilio.com/en-us/pricing).'
    source_url: https://www.twilio.com/en-us/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Twilio pricing per channel/country, trial limits, and compliance certifications were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Webhooks", "TwiML", "Client SDKs"]
  auth_methods: ["account_sid_auth_token", "api_keys", "verify_codes"]
---

# Twilio

## Overview
Twilio is a managed communications platform delivered over cloud APIs.
Developers send SMS and WhatsApp messages and place voice calls via REST APIs.
TwiML instructions control call behaviour through webhooks you host.
Verify adds OTP and verification channels for signup and login flows.
Video and Conversations cover in-app media and messaging experiences.
Twilio operates carrier, numbering, and media infrastructure for tenants.

## When to use
- Programmable SMS, voice, WhatsApp, or email notifications at scale.
- OTP verification for signup, login, and transaction confirmation.
- Voice agents and contact-centre flows driven by webhooks and TwiML.
- Products needing provisioned phone numbers in many countries.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Self-hosted telephony or air-gapped communications requirements.
- Pure data pub/sub with no numbers, media, or carrier channels.
- Workloads where per-message or per-country pricing breaks the model.
- Offline-first apps that must communicate without network access.

## Installation and setup
Create a Twilio account and credentials, then install a server SDK:

```bash
npm install twilio
```

Keep the Auth Token or API key secret in server environment variables.
Provision numbers and sender identities in the Twilio Console first.

## Configuration and usage
Send an SMS from a server-side Node.js handler:

```typescript
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID ?? "",
  process.env.TWILIO_AUTH_TOKEN ?? "",
);

await client.messages.create({
  to: "+15551234567",
  from: process.env.TWILIO_PHONE_NUMBER ?? "",
  body: "Your verification code is 123456",
});
```

Validate the `X-Twilio-Signature` header on every webhook callback.

## Limitations and trade-offs
- Pricing varies by channel, country, and message segment count.
- Sender registration and telecom compliance differ per country.
- Vendor numbers, webhooks, and Studio flows become architecture.
- Trial accounts impose limits until production upgrade and verification.

## Security and trust
- Keep Twilio credentials server-side; never embed Auth Tokens in clients.
- Validate webhook signatures before acting on callback payloads.
- Scope API keys per app and rotate them on staff changes.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Twilio is a continuously updated SaaS with versioned SDKs.
- Pin SDK versions and follow Twilio changelog and status notices.
- Exact SDK majors are not pinned where unverified; see Unknowns.
- Re-check number, sender, and compliance rules before new launches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Twilio presents its managed communications platform at twilio.com. | https://www.twilio.com | 2026-12-11 |
| `ev-002` | Twilio docs cover voice, messaging, video, verify, and SDKs. | https://www.twilio.com/docs | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Twilio pricing per channel/country, trial limits, and compliance certifications were not verified in this revision.
