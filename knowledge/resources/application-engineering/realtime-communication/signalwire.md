---
schema_version: "2.0.0"
id: "tech:signalwire"
record_revision: 2
kind: "cloud_service"
name: "SignalWire"
aliases: []
summary: "Cloud communications platform providing voice, messaging, video, and AI-enabled APIs built on open-source communications infrastructure."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging"]
maintainer: {name: "SignalWire", type: "company", url: "https://signalwire.com"}
links: {official_site: "https://signalwire.com", documentation: "https://developer.signalwire.com/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based cloud communications pricing; confirm channel and usage rates for your traffic before launch."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: WhatsApp flat fee 0.005 per message or minute (inbound and outbound; Meta fees billed separately); US short code numbers require $500 minimum monthly spend.
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted API service; you do not self-host SignalWire cloud communications infrastructure for this record."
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
    - {statement: "Your app needs hosted voice, messaging, or video APIs from SignalWire.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants programmable communications without operating media servers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host media infrastructure; this record covers the hosted cloud service.", evidence_ids: ["ev-002"]}
    - {statement: "Your traffic needs prices pinned here; SignalWire rates vary by usage.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SignalWire abstracts telephony and media behind cloud APIs, traded against usage pricing and vendor lock-in.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:twilio", relation: "alternative_to", status: "conditional", conditions: "Twilio is a broad cloud communications platform; SignalWire competes on voice, messaging, and video APIs.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:webrtc", relation: "works_with", status: "conditional", conditions: "SignalWire video and voice products commonly deliver WebRTC media to browsers and apps.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pubnub", relation: "alternative_to", status: "conditional", conditions: "PubNub focuses on realtime messaging infrastructure; SignalWire instead offers cloud voice, messaging, and video APIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https_api", "api_credentials"]
  trust_notes: "SignalWire is a remote API: protect project credentials, scope tokens per environment, and treat media and message content as cloud-processed data."
evidence:
  - {id: "ev-001", claim: "SignalWire presents cloud communications APIs at signalwire.com; exact proprietary service terms and rates were not pinned here.", source_url: "https://signalwire.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official SignalWire developer documentation covers voice, messaging, and video APIs for applications.", source_url: "https://developer.signalwire.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official SignalWire site presents its cloud communications APIs for voice, messaging, and video."
    source_url: "https://signalwire.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://signalwire.com/docs/platform/changelog). Platform changelog entries are feature/fix items (''Fixed: Send As setting on a SIP endpoint wasn''t saved i…'
    source_url: https://signalwire.com/docs/platform/changelog
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:signalwire: pricing.tiers (source: https://signalwire.com/pricing/rates).'
    source_url: https://signalwire.com/pricing/rates
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact SignalWire pricing per product was not pinned in this revision."
  - "Exact API authentication scopes per SignalWire product were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Voice API", "Messaging API", "Video API"]
  auth_methods: ["api_key"]
---
# SignalWire

## Overview
SignalWire is a cloud communications platform.
It provides voice, messaging, and video APIs.
Applications call hosted APIs with project credentials.
Media handling runs on SignalWire infrastructure for this record.
AI-enabled communications features sit on the same platform.
Pricing is usage-based per product and destination.

For evaluation, compare SignalWire against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["cloud"], with languages [].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Apps embedding voice calls through hosted APIs.
- Messaging features without operating telephony servers.
- Browser or app video sessions via hosted media.
- Teams prototyping programmable communications quickly.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: null (see the licence evidence in the frontmatter).
- Platform fit: ["cloud"] environments matching the languages listed above.

## When to avoid
- Self-hosted media-server requirements.
- Offline or air-gapped communications needs.
- Products needing pinned prices without a vendor quote.
- Apps that cannot process media through a cloud API.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Create a SignalWire project and store its credentials
in server-side environment variables:

```bash
# Create a SignalWire project; keep its token
# in server environment variables only.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Call a SignalWire API with your project token:

```bash
curl "https://api.signalwire.com/api/laml2010/Accounts/${SIGNALWIRE_PROJECT}/Calls" \
  -u "${SIGNALWIRE_PROJECT}:${SIGNALWIRE_TOKEN}"
```
Confirm the current product endpoint in SignalWire docs.
Scope tokens per environment and rotate them on exposure.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Pricing varies by product, media, and destination.
- Media and messages are processed by a cloud vendor.
- API surfaces differ across SignalWire products.
- Vendor availability joins your uptime surface.

- Exact SignalWire pricing per product was not pinned in this revision.
- Exact API authentication scopes per SignalWire product were not pinned here.

## Security and trust
- SignalWire APIs are remote calls carrying project credentials.
- Never ship server tokens inside browser or mobile bundles.
- Restrict origins and rotate keys after staff changes.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- SignalWire product APIs evolve independently of your app.
- Pin API versions and media settings in your integration.
- Exact prices are not pinned where unverified; see Unknowns.
- Re-check product docs before entering new media modes.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | SignalWire is a hosted cloud communications platform; terms not pinned here. | https://signalwire.com/ | 2026-12-11 |
| `ev-002` | SignalWire docs cover voice, messaging, and video APIs. | https://developer.signalwire.com/ | 2026-12-11 |

**Unknowns:** Exact SignalWire pricing per product was not pinned in this revision.
Exact API authentication scopes per SignalWire product were not pinned here.
