---
schema_version: "2.0.0"
id: "tech:bird"
record_revision: 2
kind: "cloud_service"
name: "Bird (MessageBird)"
aliases: ["MessageBird", "Bird"]
summary: "Cloud communications platform (formerly MessageBird) offering messaging, voice, email, and customer-engagement APIs under the Bird brand."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "messaging", "email"]
maintainer: {name: "Bird", type: "company", url: "https://www.bird.com"}
links: {official_site: "https://www.bird.com", documentation: "https://bird.com/docs/api", repository: null, changelog: null, pricing: null, security_advisories: null}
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
      summary: 'Pay-as-you-go per segment: SMS $0.0035 per US outbound long-code segment + carrier fees; WhatsApp US marketing $0.005/message + Meta fees; no monthly plan required for SMS.'
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "MessageBird rebranded to Bird; accounts and APIs may appear under either name depending on the product surface."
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
    - {statement: "Your app sends SMS, voice, email, or verifies users through Bird communications APIs.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants MessageBird/Bird numbers and channels without running telephony stacks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host messaging infrastructure on your own servers.", evidence_ids: ["ev-002"]}
    - {statement: "Your traffic needs prices pinned here; Bird rates vary by channel and country.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bird abstracts global communications channels behind APIs, traded against usage pricing and vendor lock-in.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:twilio", relation: "alternative_to", status: "conditional", conditions: "Twilio is a broad cloud communications platform; Bird competes across messaging, voice, and engagement APIs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vonage"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are cloud communications platforms offering messaging and voice APIs; Bird also spans email and engagement APIs."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sendgrid"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide transactional email APIs; Bird bundles email with SMS and voice, while SendGrid focuses on email delivery."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https_api", "api_credentials"]
  trust_notes: "Bird is a remote API: protect access keys, restrict sending origins, and treat message content as data leaving to a cloud processor."
evidence:
  - {id: "ev-001", claim: "Bird at bird.com is the rebranded MessageBird cloud communications platform; exact proprietary terms and rates were not pinned here.", source_url: "https://www.bird.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Bird presents messaging, voice, and customer-engagement APIs for applications under the Bird brand.", source_url: "https://www.bird.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Bird terms page presents the legal terms for the Bird communications platform."
    source_url: "https://bird.com/legal/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://bird.com/en-de/resources/updates). Bird platform changelog entries dated/feature only: ''SIP trunks receive the dialed number in To — Dec 8, 2026 ·…'
    source_url: https://bird.com/en-de/resources/updates
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:bird: pricing.tiers (source: https://bird.com/en-us/products/sms/pricing/vc).'
    source_url: https://bird.com/en-us/products/sms/pricing/vc
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact Bird channel pricing and allowances were not pinned in this revision."
  - "Exact current API endpoints under the Bird brand were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Voice API", "Messaging API"]
  auth_methods: ["api_key"]
---
# Bird (MessageBird)

## Overview
Bird is a cloud communications platform.
It was formerly branded MessageBird.
It offers messaging, voice, email, and engagement APIs.
Applications call hosted APIs with account credentials.
Pricing is usage-based per channel and destination.
Accounts may still show MessageBird names in places.

For evaluation, compare Bird (MessageBird) against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["cloud"], with languages [].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Apps sending SMS or chat messages to users.
- Voice and verification flows embedded in products.
- Email and engagement messaging from one vendor.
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
Create a Bird account and access key, then call
its APIs with your credentials in environment:

```bash
# Create a Bird account; store its access key
# in an environment variable, never in client code.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Message request shape (confirm endpoints in current docs):

```json
{
  "originator": "AcmeApp",
  "recipients": ["+15551234567"],
  "body": "Hello from Bird"
}
```
Send the payload to the product endpoint for your channel.
Confirm sender rules for each destination country.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Pricing varies by channel, country, and sender type.
- Message content leaves to a cloud processor.
- MessageBird-to-Bird naming differs across surfaces.
- Vendor APIs become part of your uptime surface.

- Exact Bird channel pricing and allowances were not pinned in this revision.
- Exact current API endpoints under the Bird brand were not pinned here.

## Security and trust
- Bird APIs are remote calls carrying your credentials.
- Keep access keys server-side in environment config.
- Restrict authorized senders and origins per account.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Bird product APIs evolve independently of your application.
- Pin API versions and sender setups in your integration.
- Exact prices are not pinned where unverified; see Unknowns.
- Re-check branding and endpoints after account changes.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bird (formerly MessageBird) is a hosted communications platform; terms not pinned here. | https://www.bird.com/ | 2026-12-11 |
| `ev-002` | Bird offers messaging, voice, and engagement APIs. | https://www.bird.com/ | 2026-12-11 |

**Unknowns:** Exact Bird channel pricing and allowances were not pinned in this revision.
Exact current API endpoints under the Bird brand were not pinned here.
