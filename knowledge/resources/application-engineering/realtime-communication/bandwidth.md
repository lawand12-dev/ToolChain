---
schema_version: "2.0.0"
id: "tech:bandwidth"
record_revision: 2
kind: "cloud_service"
name: "Bandwidth"
aliases: ["Bandwidth API"]
summary: "Managed cloud communications platform providing voice, messaging, emergency services, and phone numbers through REST APIs and webhooks for applications."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging"]
maintainer: {name: "Bandwidth", type: "company", url: "https://www.bandwidth.com"}
links: {official_site: "https://www.bandwidth.com", documentation: "https://dev.bandwidth.com/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Bandwidth APIs are usage based; current per-product rates, number costs, and plan limits were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Volume-based unit pricing: U.S. 10DLC SMS outbound $0.004/message, short code $0.008/message; U.S. local voice outbound $0.0100/minute, inbound $0.0055/minute.'
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Bandwidth is a continuously updated managed platform; APIs, numbers, and regulatory rules change by product and region."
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
    - {statement: "Adding US voice, messaging, phone numbers, and emergency-service capabilities to an application without operating carrier infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Products that need Bandwidth REST APIs, webhooks, and number provisioning controlled from server-side code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Self-hosted PSTN/carrier requirements or fully offline calling.", evidence_ids: ["ev-002"]}
    - {statement: "Non-US-centric deployments where Bandwidth number/regulatory coverage does not match the market.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bandwidth removes carrier operations, but numbers, pricing, recording, and emergency rules are governed by vendor coverage and regulation.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:twilio", relation: "alternative_to", status: "conditional", conditions: "Twilio provides global managed communications APIs; Bandwidth provides its managed voice, messaging, numbers, and emergency-services platform with US carrier focus.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vonage", relation: "alternative_to", conditions: "Bandwidth and Vonage both provide cloud voice and messaging APIs, numbers, and webhooks for applications.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:plivo", relation: "alternative_to", conditions: "Bandwidth and Plivo both provide programmable voice and messaging APIs for applications.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_bandwidth", "bandwidth_api_credentials"]
  trust_notes: "Keep Bandwidth credentials server-side, validate webhook signatures/requests, and never embed account credentials or tokens in clients."
evidence:
  - {id: "ev-001", claim: "Bandwidth presents Bandwidth at bandwidth.com as its cloud communications platform for voice, messaging, numbers, and emergency services.", source_url: "https://www.bandwidth.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Bandwidth developer documentation covers voice, messaging, numbers, emergency service, authentication, SDKs, and webhooks.", source_url: "https://dev.bandwidth.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Bandwidth terms of use govern use of Bandwidth websites and services."
    source_url: "https://www.bandwidth.com/legal/terms-of-use-bandwidthcom-web-sites/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:bandwidth: pricing.tiers (source: https://www.bandwidth.com/pricing/).'
    source_url: https://www.bandwidth.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Bandwidth pricing, number coverage, and compliance certifications were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Webhooks", "Voice API", "Messaging API"]
  auth_methods: ["Basic authentication"]
---

# Bandwidth

## Overview
Bandwidth is a managed cloud communications platform and carrier API provider. Applications provision phone numbers, send messages, place/receive voice calls, and integrate emergency-service (911) capabilities through Bandwidth REST APIs, SDKs, and webhooks, while Bandwidth operates the telecom network.

## When to use
- US voice/messaging apps needing numbers and carrier APIs.
- Products integrating emergency-service capabilities via API.

## When to avoid
- Self-hosted telecom or air-gapped calling requirements.
- Markets/products outside Bandwidth number and regulatory coverage.

## Installation and setup
Create Bandwidth API credentials and store them in server environment variables:
```bash
# Create credentials in the Bandwidth developer/account portal; keep secrets in server env vars only.
```

## Configuration and usage
Send a message from a server handler (account ID from your Bandwidth account):

```typescript
const auth = Buffer.from(`${process.env.BANDWIDTH_USERNAME}:${process.env.BANDWIDTH_PASSWORD}`).toString("base64");
await fetch(`https://messaging.bandwidth.com/api/v2/users/${process.env.BANDWIDTH_ACCOUNT_ID}/messages`, {
  method: "POST",
  headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
  body: JSON.stringify({ from: "+19195551212", to: ["+15551234567"], text: "Hello from Bandwidth" }),
});
```

## Limitations and trade-offs
- Coverage, number availability, and telecom regulation vary by product/region.
- Usage pricing and carrier fees must be modeled per message/call/number.
- Webhook verification and number-porting rules add operational duties.

## Security and trust
- Keep Bandwidth credentials server-side and rotate them like production secrets.
- Validate inbound webhook calls before trusting call/message events.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Bandwidth is continuously updated SaaS with versioned SDKs/APIs; pin SDK versions and follow Bandwidth changelog/release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bandwidth presents Bandwidth at bandwidth.com as its cloud communications platform for voice, messaging, numbers, and emergency services. | https://www.bandwidth.com | 2026-12-11 |
| `ev-002` | Official Bandwidth developer documentation covers voice, messaging, numbers, emergency service, authentication, SDKs, and webhooks. | https://dev.bandwidth.com/ | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Bandwidth pricing, number coverage, and compliance certifications were not verified here.
