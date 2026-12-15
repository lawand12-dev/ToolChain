---
schema_version: "2.0.0"
id: "tech:mapbox"
record_revision: 2
kind: "cloud_service"
name: "Mapbox"
aliases:
  - "Mapbox Maps API"
  - "Mapbox GL"
summary: "Mapbox is a hosted location platform providing maps, geocoding, directions, navigation, and tile APIs plus Mapbox GL JS for embedding interactive maps in web applications."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["managed-saas", "api-first", "frontend", "javascript"]
maintainer: {name: "Mapbox", type: "company", url: "https://www.mapbox.com"}
external_ids: {github_repo: "mapbox/mapbox-gl-js", npm_package: "mapbox-gl", purl: "pkg:npm/mapbox-gl"}
links: {official_site: "https://www.mapbox.com", documentation: "https://docs.mapbox.com", repository: "https://github.com/mapbox/mapbox-gl-js", changelog: null, pricing: "https://www.mapbox.com/pricing/", security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted location APIs are usage-billed per API request/map load with entry allowances; verify current rates on the official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Individual
      price_usd_month: 50
      summary: $50 per month; submit technical support tickets via web form, with a 3-business-day first response time.
    - name: Business
      price_usd_month: null
      summary: 10% of monthly spend, with a $500/month minimum ($6,000/year); includes Individual benefits plus guaranteed first response in 1 or 3 business days for P2 or P3 tickets, 4-hour emergency response during support business hours, and tailored t
    - name: Premium
      price_usd_month: null
      summary: Custom pricing; includes Business benefits plus private collaboration spaces, a dedicated Support Engineer, emergency response within 30 minutes, and other customized technical support.
platforms: ["cloud", "browser", "ios", "android", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript", "Swift", "Kotlin", "Java"]
software_status: {state: "active", replaced_by: null, note: "Hosted mapping/location service; map tiles and APIs require a Mapbox access token and are not self-hostable."}
verification: {status: "partially_verified", last_verified_at: "2026-12-15", review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: "3.37.0", lts: null, tracked_majors: [{major: "3", status: "current", released_at: null}]}
fit:
  use_when:
    - {statement: "Web/mobile products embedding styled interactive maps with geocoding, directions, or location search.", evidence_ids: ["ev-002"]}
    - {statement: "Apps needing hosted tiles, traffic, and styling instead of operating a tile server and vector stacks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Offline-first or air-gapped maps that must render from self-hosted tiles without a vendor API.", evidence_ids: ["ev-002"]}
    - {statement: "High-volume static tile serving where a self-hosted tile server over open data is materially cheaper.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hosted tiles/APIs are usage-billed; map loads and API requests must be budgeted and monitored.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "Mapbox GL JS ships TypeScript definitions used in typed frontend map code.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "Mapbox GL JS is commonly bundled by Vite frontend applications with CSS and worker handling configured.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:leaflet", relation: "alternative_to", status: "conditional", conditions: "Both render interactive maps in the browser; Mapbox GL JS uses vector tiles and a proprietary hosted platform while Leaflet is an open-source mapping library.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Use URL-restricted public tokens in browsers; keep secret (sk.*) tokens strictly server-side."
evidence:
  - {id: "ev-001", claim: "Mapbox official documentation covers Maps APIs, GL JS embedded maps, geocoding, directions, and access-token authentication.", source_url: "https://docs.mapbox.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Mapbox official site describes hosted maps, location APIs, navigation, and embedding interactive maps with Mapbox GL JS.", source_url: "https://www.mapbox.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official mapbox/mapbox-gl-js LICENSE.txt states the software is licensed under the Mapbox TOS.", "source_url": "https://raw.githubusercontent.com/mapbox/mapbox-gl-js/HEAD/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official mapbox/mapbox-gl-js release v3.37.0 confirms Mapbox GL JS version 3.37.0."
    source_url: "https://github.com/mapbox/mapbox-gl-js/releases/tag/v3.37.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.37.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:mapbox: pricing.tiers (source: https://www.mapbox.com/pricing).'
    source_url: https://www.mapbox.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Per-request pricing, free allowances, and map-load counting rules change; verify on the official pricing page before high-traffic launches."
  - "Mapbox GL JS v3 licence terms for the open-source library versus hosted-tile terms were not pinned in this revision."
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["access_token"]
  free_tier_limits: Documented entry allowances on the official pricing page; verify current request/map-load quotas before launch.
---

# Mapbox

## Overview
Mapbox is a hosted location platform. Its APIs provide map tiles/styles, geocoding, directions, matrix, and navigation data, while Mapbox GL JS renders interactive vector maps in the browser with WebGL. Access is token-based and usage-billed.

## When to use
- Web/mobile products embedding styled interactive maps with geocoding, directions, or location search.
- Apps needing hosted tiles, traffic, and styling instead of operating a tile server and vector stacks.

## When to avoid
- Offline-first or air-gapped maps that must render from self-hosted tiles without a vendor API.
- High-volume static tile serving where a self-hosted tile server over open data is materially cheaper.

## Installation and setup
```bash
npm install mapbox-gl
```

## Configuration and usage
Minimal server-side usage with credentials from the environment:

```typescript
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";
const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: [-122.4194, 37.7749],
  zoom: 12,
});
```

## Limitations and trade-offs
- Hosted tiles/APIs are usage-billed; map loads and API requests must be budgeted and monitored.
- Custom styles/data hosted in Mapbox accounts create migration work if you later move to self-hosted tiles.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Use URL-restricted public tokens in browsers; keep secret (sk.*) tokens strictly server-side.
- Rotate tokens and scope them per app/environment; audit usage to catch leaked-token abuse.
- Official documentation: https://docs.mapbox.com

## Version notes
- Mapbox GL JS v3 is the current web major; review its migration guide when upgrading from v2 examples.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Mapbox official documentation covers Maps APIs, GL JS embedded maps, geocoding, directions, and access-token authentication. | https://docs.mapbox.com | 2026-12-11 |
| `ev-002` | Mapbox official site describes hosted maps, location APIs, navigation, and embedding interactive maps with Mapbox GL JS. | https://www.mapbox.com | 2026-12-11 |

**Unknowns:** Per-request pricing, free allowances, and map-load counting rules change; verify on the official pricing page before high-traffic launches. Mapbox GL JS v3 licence terms for the open-source library versus hosted-tile terms were not pinned in this revision.
