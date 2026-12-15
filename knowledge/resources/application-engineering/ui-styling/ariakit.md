---
schema_version: "2.0.0"
id: "tech:ariakit"
record_revision: 2
kind: "library"
name: "Ariakit"
aliases: []
summary: "Accessible React component toolkit providing unstyled primitives for dialogs, menus, comboboxes, and other interactive widgets with composable state hooks."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["typescript", "javascript", "react", "frontend", "components", "accessibility", "open-source"]
maintainer: {name: "Ariakit contributors", type: "community", url: "https://ariakit.org"}
external_ids: {npm_package: "@ariakit/react", github_repo: "ariakit/ariakit"}
links: {official_site: "https://ariakit.org", documentation: "https://ariakit.org/docs", repository: "https://github.com/ariakit/ariakit", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed core Ariakit packages; Ariakit Plus recipes carry separate terms."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Core packages are MIT; Ariakit Plus recipes and the app code carry different terms."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.4.44"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2022-10-08"}]
fit:
  use_when:
    - {statement: "You build a React design system and want accessible, unstyled primitives you compose and style yourself.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs dialogs, menus, comboboxes, or popovers with WAI-ARIA behaviour handled for you.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a fully styled component set out of the box; a styled library such as MUI fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your app is not React; this record covers the @ariakit/react package line.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ariakit handles accessibility behaviour, traded against building and styling every visual layer yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Ariakit React primitives are consumed inside React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:radix-ui", relation: "alternative_to", status: "conditional", conditions: "Radix UI is also an unstyled React primitive set; Ariakit targets similar composable accessible widgets.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:headless-ui", relation: "alternative_to", status: "conditional", conditions: "Headless UI offers unstyled React and Vue components; Ariakit focuses on broader React primitives and state hooks.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ariakit primitives run in the browser: sanitize user HTML rendered through composed components, pin @ariakit/react, and patch via npm audit."
evidence:
  - {id: "ev-001", claim: "The ariakit/ariakit packages are distributed under MIT terms, while Plus recipes and app code carry separate licences.", source_url: "https://github.com/ariakit/ariakit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Ariakit site describes an accessible React toolkit with components, styles, and examples for web apps.", source_url: "https://ariakit.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ariakit/ariakit release @ariakit/react@0.4.44 confirms @ariakit/react version 0.4.44.", source_url: "https://github.com/ariakit/ariakit/releases/tag/%40ariakit%2Freact%400.4.44", source_tier: "tier1_official_primary", version_scope: "0.4.44", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official ariakit/ariakit releases page lists versioned releases with publication dates, supporting the tracked-major release dates (0.x).", source_url: "https://github.com/ariakit/ariakit/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable @ariakit/react version was not pinned in this revision; check official Ariakit releases."
  - "Exact Ariakit Plus licence terms for paid recipes were not pinned; use only the MIT packages unless licensed."
spec:
  package_ecosystem: "npm"
  package_name: "@ariakit/react"
  install_command: "npm install @ariakit/react"
  module_formats: ["esm"]
  runtime_requirements: "React application"
  typescript_types: "bundled"
---
# Ariakit

## Overview
Ariakit is a toolkit of accessible React components.
It ships unstyled primitives rather than a finished visual design.
State hooks manage disclosure, focus, and composite widget behaviour.
Components compose into dialogs, menus, popovers, and forms.
You supply styling with CSS or your own design system.
Ariakit Plus recipes add styled examples under separate terms.

For evaluation, compare Ariakit against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["browser"], with languages ["TypeScript", "JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- React design systems needing accessible behavioural primitives.
- Custom-styled dialogs, menus, comboboxes, and popovers.
- Teams wanting WAI-ARIA handling without hand-rolling focus logic.
- Component libraries that must own their visual language.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["browser"] environments matching the languages listed above.

## When to avoid
- Products wanting styled components with no styling work.
- Non-React applications using other UI stacks.
- Tiny static pages where native HTML controls suffice.
- Teams unwilling to maintain a custom design layer.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install the React package from npm:

```bash
npm install @ariakit/react
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Compose a primitive and style it yourself:

```tsx
import { Button } from "@ariakit/react/button";

export function SaveButton() {
  return <Button className="save-button">Save</Button>;
}
```
Pair primitives such as Dialog, Menu, and Combobox with your own CSS.
Keep focus and portal behaviour from Ariakit instead of reimplementing it.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- You own all visual styling and design tokens.
- Core MIT packages differ from Plus recipes in licence terms.
- Composite widget accessibility still needs keyboard testing in your app.
- Major releases can rename composition APIs; pin the version.

- Exact latest stable @ariakit/react version was not pinned in this revision; check official Ariakit releases.
- Exact Ariakit Plus licence terms for paid recipes were not pinned; use only the MIT packages unless licensed.

## Security and trust
- Ariakit code runs in the browser as part of your React bundle.
- Sanitize user-supplied HTML before rendering it inside composed components.
- Pin @ariakit/react and patch vulnerabilities via npm audit.
- Use MIT packages only unless you hold Ariakit Plus terms.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Pin the @ariakit/react major your composition code targets.
- Check release notes for renamed primitives and hook APIs.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Re-test keyboard and screen-reader flows after upgrades.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ariakit packages are MIT; Plus/app code has separate licences. | https://github.com/ariakit/ariakit | 2026-12-11 |
| `ev-002` | Ariakit provides accessible React primitives and state hooks. | https://ariakit.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable @ariakit/react version was not pinned in this revision; check official Ariakit releases.
Exact Ariakit Plus licence terms for paid recipes were not pinned; use only the MIT packages unless licensed.
