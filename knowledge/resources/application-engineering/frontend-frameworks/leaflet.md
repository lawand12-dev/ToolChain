---
schema_version: "2.0.0"
id: "tech:leaflet"
record_revision: 1
kind: "library"
name: "Leaflet"
aliases:
  - "Leaflet.js"
summary: "BSD-2-Clause open-source JavaScript library for lightweight interactive slippy maps with vector/marker layers, GeoJSON, controls, and tile providers in the browser."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "typescript"]
maintainer: {name: "Leaflet contributors", type: "community", url: "https://leafletjs.com"}
external_ids: {context7_id: "/Leaflet/Leaflet", github_repo: "Leaflet/Leaflet", npm_package: "leaflet", purl: "pkg:npm/leaflet"}
links: {official_site: "https://leafletjs.com", documentation: "https://leafletjs.com/reference.html", repository: "https://github.com/Leaflet/Leaflet", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-2-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-2-Clause open-source library; tile/API providers used with it may charge separately."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status: {state: "active", replaced_by: null, note: "Leaflet is BSD-2-Clause (GitHub org repositories show BSD-2-Clause); map tiles come from providers such as OpenStreetMap or commercial vendors."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.9.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-02-26"},{"major":"1","status":"current","released_at":"2016-09-27"},{"major":"2","status":"unknown","released_at":"2025-05-18"}]}
fit:
  use_when:
    - {statement: "Browser maps needing pan/zoom, markers, popups, and GeoJSON/vector layers with a small, framework-free API.", evidence_ids: ["ev-002"]}
    - {statement: "Dashboards plotting geographic points/polygons over OpenStreetMap or commercial tile providers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Full GIS analysis in the browser (spatial joins, routing engines) which belongs in dedicated GIS/backend tooling.", evidence_ids: ["ev-002"]}
    - {statement: "Mapbox-style hosted styles/advanced GL rendering where a WebGL map library fits better (embed via its own service record).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Leaflet is 2D slippy-map focused: pitch/bearing/3D come from plugins, not the core renderer.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Leaflet is commonly wrapped for React (for example via react-leaflet) when maps must follow component state.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vite", relation: "works_with", status: "conditional", conditions: "Vite serves Leaflet CSS/assets in frontend apps; tile layers still load from the chosen provider at runtime.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Load tiles/GeoJSON only from trusted providers and treat user-supplied GeoJSON as untrusted data (escape popup HTML)."
evidence:
  - {id: "ev-001", claim: "The Leaflet/Leaflet repository shows the BSD-2-Clause license for the Leaflet JavaScript mapping library.", source_url: "https://github.com/Leaflet/Leaflet", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Leaflet official reference/docs cover maps, tile layers, markers, GeoJSON layers, controls, and events for interactive web maps.", source_url: "https://leafletjs.com/reference.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms leaflet latest stable version 1.9.4 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/leaflet","source_tier":"tier2_registry_advisory","version_scope":"1.9.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:leaflet: versions.tracked_majors (source: https://registry.npmjs.org/leaflet).'
    source_url: https://registry.npmjs.org/leaflet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/leaflet). npm time: major 0 last published 2015-10-26; major 2 first published 2025-05-18; zero publishes since'
    source_url: https://registry.npmjs.org/leaflet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Tile-provider terms and pricing (for example hosted basemaps) are provider-specific and were not pinned in this revision."
  - "Leaflet 2.x packaging/module changes were not pinned; this revision describes the Leaflet 1.x line."
spec:
  package_ecosystem: npm
  package_name: leaflet
  install_command: npm install leaflet
  module_formats: ["umd"]
  typescript_types: definitely_typed
---

# Leaflet

## Overview
Leaflet is a lightweight JavaScript library for interactive maps. It renders slippy-map tiles with layers for markers, polylines, polygons, GeoJSON, grid/L.canvas/SVG renderers, and controls, without tying you to a hosted map service.

## When to use
- Browser maps needing pan/zoom, markers, popups, and GeoJSON/vector layers with a small, framework-free API.
- Dashboards plotting geographic points/polygons over OpenStreetMap or commercial tile providers.

## When to avoid
- Full GIS analysis in the browser (spatial joins, routing engines) which belongs in dedicated GIS/backend tooling.
- Mapbox-style hosted styles/advanced GL rendering where a WebGL map library fits better (embed via its own service record).

## Installation and setup
```bash
npm install leaflet
```

## Configuration and usage
Minimal usage:

```typescript
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const map = L.map("map").setView([51.505, -0.09], 13);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);
L.marker([51.505, -0.09]).addTo(map).bindPopup("Hello");
```

## Limitations and trade-offs
- Leaflet is 2D slippy-map focused: pitch/bearing/3D come from plugins, not the core renderer.
- Marker icon asset paths need bundler configuration so default PNGs resolve in Vite/webpack builds.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Load tiles/GeoJSON only from trusted providers and treat user-supplied GeoJSON as untrusted data (escape popup HTML).
- Keep provider API keys server-side or URL-restricted; public tile keys in bundles are routinely abused.
- Official documentation: https://leafletjs.com/reference.html

## Version notes
- Leaflet 1.x is the widely deployed line; check the official changelog/migration notes before adopting any 2.x packaging changes.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The Leaflet/Leaflet repository shows the BSD-2-Clause license for the Leaflet JavaScript mapping library. | https://github.com/Leaflet/Leaflet | 2026-12-11 |
| `ev-002` | Leaflet official reference/docs cover maps, tile layers, markers, GeoJSON layers, controls, and events for interactive web maps. | https://leafletjs.com/reference.html | 2026-12-11 |

**Unknowns:** Tile-provider terms and pricing (for example hosted basemaps) are provider-specific and were not pinned in this revision. Leaflet 2.x packaging/module changes were not pinned; this revision describes the Leaflet 1.x line.
