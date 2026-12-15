---
schema_version: "2.0.0"
id: "tech:vaadin"
record_revision: 2
kind: "library"
name: "Vaadin"
aliases: ["Vaadin Components", "Vaadin Flow"]
summary: "Java web framework and web-component set combining server-side Flow views with framework-agnostic Vaadin components for enterprise business applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["java", "frontend", "components", "fullstack", "extensible"]
maintainer: {name: "Vaadin", type: "company", url: "https://vaadin.com"}
external_ids: {github_repo: "vaadin/web-components"}
links: {official_site: "https://vaadin.com", documentation: "https://vaadin.com/docs/latest/components", repository: "https://github.com/vaadin/web-components", changelog: null, pricing: "https://vaadin.com/pricing", security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Vaadin combines freely available core components with commercial Pro components and platform subscriptions; per-component terms were not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; $0 per developer per month. Includes the Vaadin framework and open-source UI components.
    - name: Pro
      price_usd_month: 175
      summary: $175 per developer per month. Includes all commercial UI components and TestBench for automated cross-browser testing.
    - name: Enterprise Edition
      price_usd_month: null
      summary: Custom pricing; app-based with unlimited seats, licensed per application per year. Includes 15 years of maintenance per major release, Migration Toolkit, and enterprise support and assurances.
platforms: ["browser", "linux", "macos", "windows", "cloud"]
languages: ["Java", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "25.3.9"
  lts: null
  tracked_majors:
    - major: '24'
      status: current
      released_at: '2024-06-11'
    - major: '25'
      status: current
      released_at: '2025-12-16'
fit:
  use_when:
    - {statement: "Building enterprise Java business applications with Vaadin Flow server-side views and typed server-to-component binding.", evidence_ids: ["ev-002"]}
    - {statement: "Using framework-agnostic Vaadin web components from Java, React, or other front ends for CRUD grids, forms, and charts.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Small marketing sites or TypeScript-only products where a Java platform and per-component licence audit are disproportionate.", evidence_ids: ["ev-002"]}
    - {statement: "Projects that cannot audit which Vaadin components are open-core versus commercial before production use.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Vaadin gives productive server-driven enterprise UI, traded against Java/Flow coupling and a split open/commercial component licence surface.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "works_with", status: "verified", conditions: "Vaadin Flow applications are Java applications using Vaadin Flow components on the server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:primeng", relation: "alternative_to", status: "conditional", conditions: "PrimeNG provides Angular UI components; Vaadin provides Java Flow views plus framework-agnostic web components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:spring-boot"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vaadin Flow integrates with Spring Boot for building Java web applications with Vaadin views."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Vaadin Flow executes Java on the server and components in the browser: validate inputs, patch every component you ship, and audit commercial versus open-core component terms before release."
evidence:
  - {id: "ev-001", claim: "Vaadin publishes web-component source in the vaadin/web-components repository, but Vaadin licensing is split between open-core and commercial components/terms, so no single SPDX identifier is claimed.", source_url: "https://github.com/vaadin/web-components", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Vaadin documentation covers Flow views, components, theming, data binding, and using web components from client-side frameworks.", source_url: "https://vaadin.com/docs/latest/components", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vaadin/web-components release v25.3.9 confirms latest stable version 25.3.9.", source_url: "https://github.com/vaadin/web-components/releases/tag/v25.3.9", source_tier: "tier1_official_primary", version_scope: "25.3.9", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Pricing page: Free forever $0 per developer/month, open source (Apache 2.0) free for commercial use; Pro plan shown with 30-day trial and no Pro amount in highlights. (accessed 2026-12-12).", "source_url": "https://vaadin.com/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official vaadin/web-components repository presents Vaadin web components for building accessible enterprise UI elements.", source_url: "https://github.com/vaadin/web-components", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official vaadin/web-components releases page publishes the 25.x release history used for tracked majors."
    source_url: "https://github.com/vaadin/web-components/releases"
    source_tier: "tier1_official_primary"
    version_scope: "25.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:vaadin: pricing.tiers (source: https://vaadin.com/pricing).'
    source_url: https://vaadin.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-008"
    claim: "Official vaadin/web-components releases page lists versioned Vaadin releases."
    source_url: "https://github.com/vaadin/web-components/releases"
    source_tier: "tier1_official_primary"
    version_scope: "25.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Vaadin releases."
  - "Per-component licence boundaries between core and commercial Vaadin components were not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@vaadin/react-components"
  install_command: "npm install @vaadin/react-components"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Vaadin

## Overview
Vaadin is an enterprise web platform built around server-side Java Flow views and a set of web components for grids, forms, charts, and business controls. The same components can be driven from Java Flow on the server or used directly as web components in client-side applications for data-heavy CRUD interfaces.

## When to use
- Java enterprise applications using Flow for full-stack views.
- CRUD-heavy business UIs built from Vaadin web components in any front end.

## When to avoid
- Lightweight content sites that do not need enterprise components or a Java backend.
- Teams unwilling to audit open-core versus commercial component licensing.

## Installation and setup
Use Vaadin web components from npm, or start a Flow project from Vaadin starters:
```bash
npm install @vaadin/react-components
```

## Configuration and usage
Bind a server-side Flow button in Java:

```java
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route("")
public class MainView extends VerticalLayout {
  public MainView() {
    add(new Button("Save", event -> { /* handle save */ }));
  }
}
```

## Limitations and trade-offs
- Licensing is split per component between open-core and commercial terms; audit before production.
- Flow-centric development couples UI work to a Java server process.
- Component majors align with Vaadin platform releases and need staged upgrades.

## Security and trust
- Treat Vaadin Flow routes like any server endpoint: authenticate, authorize, and validate inputs.
- Patch Vaadin components you ship and confirm licence terms for commercial components.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Vaadin releases platform majors with aligned Flow and component versions; pin a platform line and test upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Vaadin publishes web-component source in the vaadin/web-components repository, but Vaadin licensing is split between open-core and commercial components/terms, so no single SPDX identifier is claimed. | https://github.com/vaadin/web-components | 2026-12-11 |
| `ev-002` | Official Vaadin documentation covers Flow views, components, theming, data binding, and using web components from client-side frameworks. | https://vaadin.com/docs/latest/components | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Vaadin releases. Per-component licence boundaries between core and commercial Vaadin components were not verified in this revision.
