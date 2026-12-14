---
schema_version: "2.0.0"
id: "tech:sinch"
record_revision: 1
kind: "cloud_service"
name: "Sinch"
aliases: []
summary: "Cloud communications platform providing messaging, voice, email, and verification APIs for applications that need programmable customer engagement channels."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "email"]
maintainer: {name: "Sinch", type: "company", url: "https://sinch.com"}
links: {official_site: "https://sinch.com", documentation: "https://developers.sinch.com/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based cloud communications pricing; confirm channel and country rates for your traffic before launch."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Pay-as-you-go per SMS message; e.g. 10DLC /bin/bash.0078 per outbound message (carrier fees apply), SMS-enabled number .00/month.
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted API service; you do not self-host Sinch channel infrastructure."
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
    - {statement: "Your app sends SMS, voice, email, or verification messages through hosted communications APIs.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants Sinch numbers and channels without operating telephony infrastructure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host messaging infrastructure on your own servers.", evidence_ids: ["ev-002"]}
    - {statement: "Your traffic needs prices pinned here; Sinch rates vary by channel and country.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sinch abstracts global telephony channels behind APIs, traded against usage pricing and vendor lock-in.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:twilio", relation: "alternative_to", status: "conditional", conditions: "Twilio is a broad cloud communications platform; Sinch competes across messaging, voice, and verification APIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https_api", "api_credentials"]
  trust_notes: "Sinch is a remote API: protect project credentials, restrict sending origins, and treat message content as data leaving to a cloud processor."
evidence:
  - {id: "ev-001", claim: "Sinch presents cloud communications APIs at sinch.com; exact proprietary service terms and rates were not pinned here.", source_url: "https://sinch.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sinch developer documentation covers messaging, voice, and verification APIs for applications.", source_url: "https://developers.sinch.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:sinch: license.spdx (source: https://sinch.com).'
    source_url: https://sinch.com
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:sinch: pricing.tiers (source: https://sinch.com/pricing/sms/).'
    source_url: https://sinch.com/pricing/sms/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://developers.sinch.com/docs/conversation/release-notes). Sinch hosted API release notes are headed by date only, e.g. Conversation API ''2026-12-09 —…'
    source_url: https://developers.sinch.com/docs/conversation/release-notes
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact Sinch channel pricing and free allowances were not pinned in this revision."
  - "Exact API authentication scopes per Sinch product were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Voice API", "Messaging API"]
  auth_methods: ["api_key", "oauth2"]
---
# Sinch

## Overview
Sinch is a cloud communications platform.
It offers messaging, voice, email, and verification APIs.
Applications call hosted APIs instead of running telephony stacks.
Phone numbers and sender identities are provisioned accounts.
Pricing is usage-based per channel and destination.
Developer documentation covers each product API.

For evaluation, compare Sinch against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["cloud"], with languages [].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Apps sending SMS or chat messages to users.
- Voice calling or verification flows embedded in products.
- Customer-engagement messaging across channels.
- Teams avoiding self-hosted telephony infrastructure.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: null (see the licence evidence in the frontmatter).
- Platform fit: ["cloud"] environments matching the languages listed above.

## When to avoid
- Self-hosted communications requirements.
- Offline or air-gapped messaging needs.
- Products needing pinned prices without a vendor quote.
- Apps that cannot send message content to a cloud API.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Create a Sinch account and project, then call
its APIs with your project credentials:

```bash
# Create a Sinch project and store its credentials
# in environment variables; then call the product API.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Send an SMS-style message request (shape per product docs):

```bash
curl -X POST "https://sms.api.sinch.com/xms/v1/${SINCH_PROJECT}/batches" \
  -H "Authorization: Bearer ${SINCH_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"from":"AcmeApp","to":["+15551234567"],"body":"Hello from Sinch"}'
```
Replace placeholders with your project and token values.
Confirm sender provisioning rules for each country.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Pricing varies by channel, country, and sender type.
- Message content leaves to a cloud processor.
- Number provisioning rules differ by market.
- Vendor APIs become part of your uptime surface.

- Exact Sinch channel pricing and free allowances were not pinned in this revision.
- Exact API authentication scopes per Sinch product were not pinned here.

## Security and trust
- Sinch APIs are remote calls carrying your credentials.
- Keep tokens in environment config, never in client bundles that expose them.
- Restrict authorized sending numbers and origins.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Product APIs evolve independently of your application.
- Pin API versions and sender setups in your integration.
- Exact prices are not pinned where unverified; see Unknowns.
- Re-check channel rules before entering new countries.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sinch is a hosted cloud communications platform; terms not pinned here. | https://sinch.com/ | 2026-12-11 |
| `ev-002` | Sinch docs cover messaging, voice, and verification APIs. | https://developers.sinch.com/ | 2026-12-11 |

**Unknowns:** Exact Sinch channel pricing and free allowances were not pinned in this revision.
Exact API authentication scopes per Sinch product were not pinned here.
