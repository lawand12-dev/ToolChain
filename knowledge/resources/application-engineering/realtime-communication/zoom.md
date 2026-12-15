---
schema_version: "2.0.0"
id: "tech:zoom"
record_revision: 2
kind: "cloud_service"
name: "Zoom API"
aliases: ["Zoom"]
summary: "Managed cloud communications API platform from Zoom providing meetings, webinars, phone, chat, and video integrations through REST APIs and webhooks."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["managed-saas", "api-first", "free-tier"]
maintainer: {name: "Zoom", type: "company", url: "https://zoom.us"}
links: {official_site: "https://zoom.us", documentation: "https://developers.zoom.us/docs/api/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted Zoom pricing is plan and usage based; current rates, limits, and included entitlements were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Workplace Basic
      price_usd_month: 0
      summary: Free; includes meetings up to 40 minutes, limited AI notes/summary/chat, and Chat and Calendar.
    - name: Workplace Pro
      price_usd_month: 14.16
      summary: Per user/month, billed annually as a single upfront charge; meetings up to 30 hours, 10 GB cloud storage, and expanded AI tools.
    - name: Workplace Business
      price_usd_month: 18.33
      summary: Per user/month, billed annually as a single upfront charge; up to 300 meeting participants, custom branding, Scheduler, and expanded Whiteboard.
    - name: Workplace Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. Includes one-touch meeting rooms, workspace reservation, captions in 35+ languages, and governance features.
platforms: ["cloud", "browser", "ios", "android"]
software_status:
  state: "active"
  replaced_by: null
  note: "Zoom is a continuously updated managed platform; APIs, plans, and compliance rules change by product."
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
    - {statement: "Your app needs programmatic meetings, webinars, phone, or chat without operating media infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "You need Zoom REST APIs, webhooks, and Meeting/Video SDKs joined with short-lived tokens.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the media stack or fully offline calling.", evidence_ids: ["ev-002"]}
    - {statement: "Your need is a developer-controlled WebRTC SFU rather than Zoom's managed meetings product.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Zoom removes meetings operations, but features, minutes, and entitlements are governed by vendor plans and regions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:livekit", relation: "alternative_to", status: "conditional", conditions: "LiveKit provides WebRTC media infrastructure you can self-host or use hosted; Zoom API exposes Zoom's managed meetings and communications products.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:agora", relation: "alternative_to", status: "conditional", conditions: "Agora provides managed RTC media SDKs you embed; Zoom API centres on Zoom meetings, webinars, phone, and chat products.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:twilio", relation: "alternative_to", conditions: "Zoom is a meetings and communications platform while Twilio provides programmable voice and messaging APIs; both deliver cloud communications.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_zoom", "zoom_oauth_credentials"]
  trust_notes: "Keep Zoom OAuth credentials and server-to-server tokens server-side, validate webhook signatures, and never embed account credentials in clients."
evidence:
  - {id: "ev-001", claim: "Zoom presents Zoom at zoom.us as its communications platform for meetings, chat, phone, and related products.", source_url: "https://zoom.us", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Zoom developer documentation covers REST APIs, webhooks, Meeting SDK, Video SDK, authentication, and app integrations.", source_url: "https://developers.zoom.us/docs/api/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Zoom Terms of Service govern use of Zoom meetings, chat, phone, webinar, and related services."
    source_url: "https://zoom.us/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:zoom: pricing.tiers (source: https://zoom.us/pricing).'
    source_url: https://zoom.us/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision."
  - "Zoom pricing per plan, meeting limits, and compliance certifications were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "Webhooks", "Meeting SDK", "Video SDK"]
  auth_methods: ["OAuth 2.0", "Server-to-server OAuth"]
---

# Zoom API

## Overview
The Zoom API is the developer surface of Zoom's managed communications platform. Applications create and manage meetings and webinars, read users and recordings, receive webhook events, and embed meetings or video sessions with the Meeting SDK and Video SDK.

Zoom operates the media, identity, and telephony infrastructure; your servers only hold OAuth credentials and mint joins or tokens.

## When to use
- Programmatic Zoom meetings, webinars, and phone features inside a product.
- Embedding Zoom meetings or video sessions with vendor-operated media.

## When to avoid
- Self-hosted or air-gapped media requirements.
- Applications that need their own WebRTC SFU and participant control.

## Installation and setup
```bash
# Create a Zoom app and OAuth credentials in the Zoom developer portal;
# keep client ID/secret in server environment variables, never in browser code.
```

## Configuration and usage
Create a meeting from a server handler with an access token:

```typescript
await fetch("https://api.zoom.us/v2/users/me/meetings", {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.ZOOM_ACCESS_TOKEN}`, "Content-Type": "application/json" },
  body: JSON.stringify({ topic: "Weekly sync", type: 1 }),
});
```

## Limitations and trade-offs
- Plan entitlements and per-product limits govern meetings, webinars, and telephony features.
- Vendor-operated media constrains recording, region, and data-residency choices.
- OAuth app types, scopes, and deprecations must be tracked as Zoom evolves them.

## Security and trust
- Keep Zoom secrets server-side and mint joins or tokens only after authorising the user.
- Validate Zoom webhook signatures before acting on event payloads.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Zoom is a continuously updated SaaS with versioned SDKs; pin SDK versions and follow Zoom release notes.
- Exact SDK majors are not pinned where unverified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Zoom presents Zoom at zoom.us as its communications platform for meetings, chat, phone, and related products. | https://zoom.us | 2026-12-11 |
| `ev-002` | Official Zoom developer documentation covers REST APIs, webhooks, Meeting SDK, Video SDK, authentication, and app integrations. | https://developers.zoom.us/docs/api/ | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; SDK versions were not pinned in this revision. Zoom pricing per plan, meeting limits, and compliance certifications were not verified here.
