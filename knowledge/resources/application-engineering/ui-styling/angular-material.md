---
schema_version: "2.0.0"
id: "tech:angular-material"
record_revision: 1
kind: "library"
name: "Angular Material"
aliases: ["Material Design for Angular", "@angular/material"]
summary: "Angular Material is Google's Angular component library implementing Material Design with accessible @angular/cdk-based components, theming, and Angular forms support."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "javascript", "frontend", "components", "accessibility"]
maintainer: {name: "Google", type: "company", url: "https://material.angular.io"}
external_ids: {npm_package: "@angular/material", purl: "pkg:npm/%40angular/material", github_repo: "angular/components"}
links: {official_site: "https://material.angular.io", documentation: "https://material.angular.io/guide/getting-started", repository: "https://github.com/angular/components", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "22.3.3"
  lts: null
  tracked_majors: [{"major": "21", "status": "maintenance", "released_at": "2025-11-19"}, {"major": "22", "status": "current", "released_at": "2026-06-03"}]
fit:
  use_when:
    - {statement: "You are building an Angular app and want Google's Material Design components built on the Angular CDK.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs accessible form controls, dialogs, tables, and theming that follow Angular conventions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is not Angular; Angular Material components require the Angular framework and CDK.", evidence_ids: ["ev-002"]}
    - {statement: "You want headless primitives to style entirely yourself rather than Material Design defaults.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Angular Material is the official Material system for Angular, but its design defaults are strong and bundle/themes must be managed.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "requires", status: "verified", conditions: "Angular Material packages (@angular/material, @angular/cdk) are Angular libraries.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Angular Material components render in the browser with Angular sanitization; avoid bypassing sanitization for user HTML."
evidence:
  - {id: "ev-001", claim: "Angular Material is distributed under the MIT License in the angular/components repository on GitHub.", source_url: "https://github.com/angular/components/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Angular Material getting-started guide covers installing @angular/material and @angular/cdk, theming, and component use.", source_url: "https://material.angular.io/guide/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @angular/material latest stable version 22.3.3 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@angular%2fmaterial","source_tier":"tier2_registry_advisory","version_scope":"22.3.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (21, 22) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://angular.dev/reference/releases", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:angular-material: npm registry dependencies of @angular/material@22.3.3: ^2.3.0 (source: https://registry.npmjs.org/%40angular%2Fmaterial).'
    source_url: https://registry.npmjs.org/%40angular%2Fmaterial
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Angular releases."
spec:
  package_ecosystem: "npm"
  package_name: "@angular/material"
  install_command: "npm install @angular/material @angular/cdk"
  module_formats: ["esm"]
  runtime_requirements: "Angular application"
  typescript_types: "bundled"
---

# Angular Material

## Overview
Angular Material is Google's Material Design component library for Angular. Components are built on the Angular Component Dev Kit (CDK) for accessibility, focus, and overlay behaviour, and are themed through Angular Material theming tokens and typography.

## When to use
- You are building an Angular app and want Google's Material Design components built on the Angular CDK.
- Your team needs accessible form controls, dialogs, tables, and theming that follow Angular conventions.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your app is not Angular; Angular Material components require the Angular framework and CDK.
- You want headless primitives to style entirely yourself rather than Material Design defaults.

## Installation and setup
Install the Material and CDK packages into an Angular project:

```bash
npm install @angular/material @angular/cdk
```

## Configuration and usage
```typescript
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  imports: [MatButtonModule],
  template: `<button mat-raised-button color="primary">Save</button>`
})
export class SaveButton {}
```

## Limitations and trade-offs
- Angular Material is the official Material system for Angular, but its design defaults are strong and bundle/themes must be managed.
- Material defaults require systematic theming overrides for a strongly custom brand identity.
- Keep @angular/material and @angular/cdk versions aligned with your Angular major version.

## Security and trust
- Angular Material components render in the browser with Angular sanitization; avoid bypassing sanitization for user HTML.
- Use Angular's built-in sanitization, avoid unsafe HTML bindings for user content, and patch @angular/* packages with Angular updates.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Angular Material versions with Angular majors in angular/components; keep material/cdk/core versions aligned.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Angular Material is distributed under the MIT License in the angular/components repository on GitHub. | https://github.com/angular/components/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Angular Material getting-started guide covers installing @angular/material and @angular/cdk, theming, and component use. | https://material.angular.io/guide/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Angular releases.
