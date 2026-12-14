---
schema_version: "2.0.0"
id: "tech:primevue"
record_revision: 1
kind: "library"
name: "PrimeVue"
aliases: []
summary: "Vue UI component library from PrimeTek providing a rich set of accessible components, themes, and form and data controls for Vue applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["vue", "javascript", "frontend", "components", "accessibility", "open-source"]
maintainer: {name: "PrimeTek Informatics", type: "company", url: "https://primevue.org"}
external_ids: {npm_package: "primevue", purl: "pkg:npm/primevue", github_repo: "primefaces/primevue"}
links: {official_site: "https://primevue.org", documentation: "https://primevue.org/guide", repository: "https://github.com/primefaces/primevue", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Existing MIT-licensed PrimeVue versions remain MIT; confirm PrimeUI terms for current releases."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Upstream primefaces/primevue states security fixes only, with development continuing at PrimeUI; existing MIT versions remain MIT."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-12-04'
    - major: '1'
      status: eol
      released_at: '2020-01-13'
      snapshot_path: "knowledge/versions/tech-primevue/1.md"
      migration_url: "https://registry.npmjs.org/primevue"
    - major: '2'
      status: eol
      released_at: '2020-07-06'
      snapshot_path: "knowledge/versions/tech-primevue/2.md"
      migration_url: "https://registry.npmjs.org/primevue"
    - major: '3'
      status: unknown
      released_at: '2020-10-11'
    - major: '4'
      status: unknown
      released_at: '2024-07-03'
    - major: '5'
      status: current
      released_at: '2026-07-15'
fit:
  use_when:
    - {statement: "You build a Vue app and want PrimeTek themed components including data tables, dialogs, menus, and form controls.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants ready-made Vue components with PrimeVue theming instead of assembling primitives.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is React or Angular; PrimeReact and PrimeNG are the sibling products for those frameworks.", evidence_ids: ["ev-002"]}
    - {statement: "You need the current development line; upstream directs new development to PrimeUI rather than this repository.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PrimeVue breadth speeds Vue UI delivery, traded against an upstream repository now in security-fixes-only maintenance.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "requires", status: "verified", conditions: "PrimeVue components are Vue components consumed in Vue applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:primereact", relation: "alternative_to", status: "conditional", conditions: "PrimeReact is the React sibling from PrimeTek with a similar component and theme model.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vuetify", relation: "alternative_to", status: "conditional", conditions: "Vuetify is a Material Design Vue component framework; PrimeVue offers PrimeTek themes and unstyled mode.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "PrimeVue components render in the browser: sanitize user-supplied HTML passed to flows such as dialogs and overlays, and patch primevue via npm audit."
evidence:
  - {id: "ev-001", claim: "Existing PrimeVue versions published under MIT remain MIT; the primefaces/primevue repository states security fixes only and development continuing at PrimeUI.", source_url: "https://github.com/primefaces/primevue", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official PrimeVue site describes a Vue UI component library with 90+ components installed via the primevue npm package.", source_url: "https://primevue.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms primevue latest stable version 5.0.6 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/primevue","source_tier":"tier2_registry_advisory","version_scope":"5.0.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:primevue: versions.tracked_majors (source: https://registry.npmjs.org/primevue).'
    source_url: https://registry.npmjs.org/primevue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/primevue). npm time: major 0 last published 2018-12-04; major 2 first published 2020-05-15; zero publishes since || npm time: major 1 last publis…'
    source_url: https://registry.npmjs.org/primevue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable primevue version was not pinned in this revision; check official PrimeVue and PrimeUI releases."
  - "Exact current PrimeUI licence and migration terms were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "primevue"
  install_command: "npm install primevue"
  module_formats: ["esm"]
  runtime_requirements: "Vue application"
  typescript_types: "bundled"
---
# PrimeVue

## Overview
PrimeVue is a Vue UI component library from PrimeTek.
It provides inputs, buttons, data tables, dialogs, menus, and charts.
Components support styled themes or an unstyled mode.
PrimeVue targets enterprise Vue applications with data-heavy screens.
Usage starts with the `primevue` npm package and a theme or unstyled setup.
Upstream now directs ongoing development to PrimeUI.

For evaluation, compare PrimeVue against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["browser"], with languages ["JavaScript", "TypeScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Enterprise Vue apps needing tables, trees, menus, and dialogs.
- Teams wanting themed components without building every control.
- Admin and dashboard apps with heavy form and grid requirements.
- Projects already aligned with the PrimeTek component family.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["browser"] environments matching the languages listed above.

## When to avoid
- Non-Vue applications; use PrimeReact for React or PrimeNG for Angular.
- New work requiring the actively developed PrimeUI replacement line.
- Designs that must follow Material Design exactly.
- Tiny landing pages where a full component suite is unnecessary weight.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Add PrimeVue to a Vue project:

```bash
npm install primevue
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Use a component in a Vue single-file component:

```vue
<script setup lang="ts">
import { ref } from "vue";
import Button from "primevue/button";
import InputText from "primevue/inputtext";

const name = ref("");
</script>

<template>
  <InputText v-model="name" placeholder="Name" />
  <Button label="Save" icon="pi pi-check" />
</template>
```
Import a PrimeVue theme, or use unstyled mode with your own CSS.
Register components per the guide for the major you pin.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- The upstream repository is security-fixes only; development moved to PrimeUI.
- Confirm which PrimeVue or PrimeUI terms apply to the version you install.
- Rich component CSS and JS add download weight to small pages.
- PrimeTek theming conventions become part of your design system.

- Exact latest stable primevue version was not pinned in this revision; check official PrimeVue and PrimeUI releases.
- Exact current PrimeUI licence and migration terms were not pinned in this revision.

## Security and trust
- PrimeVue components render Vue templates in the browser.
- Sanitize any user HTML rendered through PrimeVue flows.
- Confirm edition licence before production use of current releases.
- Patch primevue via npm audit and pin versions in the lockfile.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Existing MIT majors remain MIT even as development moves to PrimeUI.
- Pin the package and theme versions together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check PrimeUI migration guidance before moving Vue majors.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT PrimeVue versions remain MIT; repo is security-fixes only, development at PrimeUI. | https://github.com/primefaces/primevue | 2026-12-11 |
| `ev-002` | PrimeVue is a broad Vue UI library installed via the primevue package. | https://primevue.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable primevue version was not pinned in this revision; check official PrimeVue and PrimeUI releases.
Exact current PrimeUI licence and migration terms were not pinned in this revision.
