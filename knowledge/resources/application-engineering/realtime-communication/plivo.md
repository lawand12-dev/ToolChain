---
schema_version: "2.0.0"
id: "tech:plivo"
record_revision: 1
kind: "cloud_service"
name: "Plivo"
aliases: ["Plivo API"]
summary: "Managed cloud communications API providing voice calls, SMS messaging, phone numbers, and related services through REST APIs, SDKs, and webhooks."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "free-tier"]
maintainer: {name: "Plivo", type: "company", url: "https://www.plivo.com"}
links: {official_site: "https://www.plivo.com", documentation: "https://www.plivo.com/docs/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Plivo APIs are usage based with possible trial credits; current rates, number costs, and limits were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: Usage-based, no fixed monthly price; includes $10 in free credits, U.S. and India coverage, SIP Trunking, Audio Streaming, AI Agents and Phone Numbers, 2 RPS, 50 call concurrency, and up to $2,500 of monthly usage.
    - name: Enterprise
      price_usd_month: 1000
      summary: 'Starts at $1,000 per month; includes everything in Pay as you go, coverage across 190+ countries, SMS, WhatsApp and Verify API, shortcodes and custom sender IDs, custom pricing, volume discounts, billing intervals and concurrency, and BAA, '
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Plivo is a continuously updated managed platform; APIs, numbers, and compliance rules change by product."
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
    - {statement: "Adding voice calls, SMS, and phone numbers to an application through Plivo REST APIs/SDKs without operating telecom infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Products that need Plivo call/message flows, number provisioning, and webhook events driven from server code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Self-hosted or air-gapped telephony requirements where a managed CPaaS cannot be used.", evidence_ids: ["ev-002"]}
    - {statement: "Applications requiring their own media/SFU stack rather than Plivo managed voice/messaging products.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Plivo removes telecom operations, but pricing, numbers, recording, and compliance are governed by vendor plans and regions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:twilio", relation: "alternative_to", status: "conditional", conditions: "Twilio provides managed global communications APIs; Plivo provides managed voice, SMS, numbers, and related communications APIs with its own pricing/coverage.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_plivo", "plivo_auth_credentials"]
  trust_notes: "Keep Plivo Auth ID/token server-side, validate Plivo webhook signatures, and never embed account credentials in browser/mobile clients."
evidence:
  - {id: "ev-001", claim: "Plivo presents Plivo at plivo.com as its cloud communications platform for voice, messaging, numbers, and related services.", source_url: "https://www.plivo.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Plivo documentation covers voice, SMS, numbers, authentication, SDKs, APIs, and webhooks.", source_url: "https://www.plivo.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:plivo: license.spdx (source: https://www.plivo.com).'
    source_url: https://www.plivo.com
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:plivo: pricing.tiers (source: https://www.plivo.com/pricing/).'
    source_url: https://www.plivo.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Plivo pricing per product, number availability by country, and compliance certifications were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Webhooks", "Voice API", "Messaging API"]
  auth_methods: ["Auth ID and auth token"]
---

# Plivo

## Overview
Plivo is a managed cloud communications platform. Applications place and receive voice calls, send SMS messages, and provision phone numbers through Plivo REST APIs and SDKs, with XML/webhook call control, while Plivo operates the telecom and media infrastructure.

## When to use
- Programmatic voice/SMS features inside a product.
- Number provisioning and webhook-driven call/message automation.

## When to avoid
- Self-hosted telecom/media requirements.
- Products whose countries/numbers are outside Plivo coverage.

## Installation and setup
Install a Plivo SDK on the server and configure credentials from environment variables:
```bash
pip install plivo
# Set PLIVO_AUTH_ID and PLIVO_AUTH_TOKEN in server environment variables.
```

## Configuration and usage
Send an SMS with the Python SDK:

```python
import os
import plivo

client = plivo.RestClient(os.environ["PLIVO_AUTH_ID"], os.environ["PLIVO_AUTH_TOKEN"])
client.messages.create(src="15551234567", dst="15557654321", text="Hello from Plivo")
```

## Limitations and trade-offs
- Per-product pricing and country/number coverage govern calls and messages.
- Managed call-control XML/webhooks must be operated and secured by your servers.
- API/SDK deprecations and regulatory rules (sender registration etc.) change over time.

## Security and trust
- Keep Plivo Auth ID/token server-side; mint calls/messages only after authorizing users.
- Validate Plivo webhook signatures before acting on call/message events.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Plivo is continuously updated SaaS with versioned SDKs; pin SDK versions and follow Plivo release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Plivo presents Plivo at plivo.com as its cloud communications platform for voice, messaging, numbers, and related services. | https://www.plivo.com | 2026-12-11 |
| `ev-002` | Official Plivo documentation covers voice, SMS, numbers, authentication, SDKs, APIs, and webhooks. | https://www.plivo.com/docs/ | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Plivo pricing per product, number availability by country, and compliance certifications were not verified here.
