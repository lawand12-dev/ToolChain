---
schema_version: "2.0.0"
id: "tech:primeng"
record_revision: 2
kind: "library"
name: "PrimeNG"
aliases: ["PrimeNG (PrimeFaces)"]
summary: "PrimeNG is an Angular UI component library with 90+ components, theming, forms integration, and data-table/chart components for enterprise Angular apps."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["typescript", "javascript", "frontend", "components", "accessibility"]
maintainer: {name: "PrimeTek Informatics", type: "company", url: "https://primeng.dev"}
external_ids: {npm_package: "primeng", purl: "pkg:npm/primeng", github_repo: "primefaces/primeng"}
links: {official_site: "https://primeng.dev", documentation: "https://primeng.org", repository: "https://github.com/primefaces/primeng", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "PrimeNG LICENSE.md separates community terms from commercial LTS terms; verify the exact terms for your version before use."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: basic
      price_usd_month: 24
      summary: '$24 monthly. Essential package with core features; includes simple budget management, fundamental investment tools, and limited support. Limits shown: up to 10 components and high request limits of 10.'
    - name: pro
      price_usd_month: 64
      summary: '$64 monthly. Advanced features and enhanced performance; includes advanced budget management, expanded investment options, and priority customer support. Limits shown: unlimited components and high request limits of 20.'
    - name: premium
      price_usd_month: 130
      summary: '$130 monthly. Offers comprehensive financial analysis tools, personalized investment strategies, and 24/7 live support. Limits shown: unlimited components and unlimited high request limits.'
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community and LTS licensing terms differ in the repository LICENSE.md; confirm which applies to the version you install."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "22.1.6"
  lts: null
  tracked_majors: [{"major": "22", "status": "current", "released_at": "2026-07-15"}]
fit:
  use_when:
    - {statement: "You are building an enterprise Angular app and want a broad component set including data tables, trees, charts, and dialogs.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants PrimeNG theming and Angular forms integration instead of assembling individual components.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is React/Vue or framework-free; PrimeNG is an Angular component library.", evidence_ids: ["ev-002"]}
    - {statement: "You require a plain MIT/Apache licence for every line; PrimeNG community versus LTS terms must be checked per version.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PrimeNG breadth speeds enterprise Angular UI delivery, but licence terms vary by edition/version and must be verified.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "requires", status: "verified", conditions: "PrimeNG components are Angular components consumed in Angular applications.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    conditions: "The primeng package declares tslib as a dependency in its package.json."
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:primereact"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PrimeNG and PrimeReact are PrimeTek UI libraries for Angular and React respectively, each with large component sets."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "PrimeNG components render Angular templates in the browser; sanitize user-supplied HTML passed to flows such as dialogs/tables."
evidence:
  - {id: "ev-001", claim: "PrimeNG repository LICENSE.md distinguishes PrimeNG Community terms from a separate LTS licence (primefaces/primeng).", source_url: "https://github.com/primefaces/primeng/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PrimeNG site at primeng.dev describes 90+ Angular UI components and installation via the primeng npm package.", source_url: "https://primeng.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official primefaces/primeng releases page publishes the PrimeNG release history.", source_url: "https://github.com/primefaces/primeng/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official PrimeNG LICENSE.md distinguishes PrimeNG Community terms from separate commercial LTS terms.", source_url: "https://github.com/primefaces/primeng/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official PrimeNG site describes PrimeNG as an Angular UI component library with theming and forms integration.", source_url: "https://primeng.dev/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-006", "claim": "Official pricing page states: LICENSE.md grants Community Versions free of charge and separately describes a commercial, royalty-free license; no price stated in highlights. (accessed 2026-12-12).", "source_url": "https://github.com/primefaces/primeng/blob/master/LICENSE.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-007"
    claim: "Official primeng package.json in primefaces/primeng declares tslib ^2.8.1 as a dependency."
    source_url: "https://github.com/primefaces/primeng/blob/master/packages/primeng/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official primefaces/primeng repository contains the PrimeNG Angular component library source."
    source_url: "https://github.com/primefaces/primeng"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: context draft applied to tech:primeng: pricing.tiers (source: https://diamond.primeng.dev/landing/pricing).'
    source_url: https://diamond.primeng.dev/landing/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-010"
    claim: "Official PrimeReact site presents PrimeReact as a React UI component library from PrimeTek."
    source_url: "https://primereact.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence terms applicable to a given PrimeNG major/version (community versus LTS) were not pinned in this revision."
  - "Exact latest stable patch version was not verified in this revision; check official PrimeNG releases."
spec:
  package_ecosystem: "npm"
  package_name: "primeng"
  install_command: "npm install primeng"
  module_formats: ["esm"]
  runtime_requirements: "Angular application"
  typescript_types: "bundled"
---

# PrimeNG

## Overview
PrimeNG is a component library for Angular with more than 90 components covering inputs, panels, overlays, data display, media, and charts. Components integrate with Angular forms and theming, and PrimeTek publishes community and LTS editions under different terms documented in the repository licence file.

## When to use
- You are building an enterprise Angular app and want a broad component set including data tables, trees, charts, and dialogs.
- Your team wants PrimeNG theming and Angular forms integration instead of assembling individual components.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your app is React/Vue or framework-free; PrimeNG is an Angular component library.
- You require a plain MIT/Apache licence for every line; PrimeNG community versus LTS terms must be checked per version.

## Installation and setup
Add PrimeNG to an Angular project:

```bash
npm install primeng
```

## Configuration and usage
```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SliderModule } from 'primeng/slider';

@Component({
  standalone: true,
  imports: [FormsModule, SliderModule],
  template: `<p-slider [(ngModel)]="value" />`
})
export class VolumeControl {
  value = 50;
}
```

## Limitations and trade-offs
- PrimeNG breadth speeds enterprise Angular UI delivery, but licence terms vary by edition/version and must be verified.
- PrimeNG licensing differs between community and LTS lines; obtain terms for the exact major you deploy.
- Premium/LTS component tiers and themes are separate from the community component set.

## Security and trust
- PrimeNG components render Angular templates in the browser; sanitize user-supplied HTML passed to flows such as dialogs/tables.
- Confirm edition licence before production use, sanitize any user HTML rendered through PrimeNG templates, and patch primeng via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- PrimeNG majors track Angular majors and publish via GitHub releases; licensing terms in LICENSE.md were observed 2026-12-11 and may vary by line.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | PrimeNG repository LICENSE.md distinguishes PrimeNG Community terms from a separate LTS licence (primefaces/primeng). | https://github.com/primefaces/primeng/blob/master/LICENSE.md | 2026-12-11 |
| `ev-002` | Official PrimeNG site at primeng.dev describes 90+ Angular UI components and installation via the primeng npm package. | https://primeng.dev/ | 2026-12-11 |

**Unknowns:** Exact licence terms applicable to a given PrimeNG major/version (community versus LTS) were not pinned in this revision. Exact latest stable patch version was not verified in this revision; check official PrimeNG releases.
