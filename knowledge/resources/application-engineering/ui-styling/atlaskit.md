---
schema_version: "2.0.0"
id: "tech:atlaskit"
record_revision: 2
kind: "library"
name: "Atlassian Atlaskit"
aliases: ["Atlaskit"]
summary: "Atlassian's collection of React UI components, patterns, and tokens used across Atlassian products, installed per package with mixed licensing across packages."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["javascript", "typescript", "react", "frontend", "components", "accessibility"]
maintainer: {name: "Atlassian", type: "company", url: "https://atlaskit.atlassian.com"}
external_ids: {npm_package: "@atlaskit/button", purl: "pkg:npm/%40atlaskit/button", github_repo: "atlassian/atlaskit"}
links: {official_site: "https://atlaskit.atlassian.com", documentation: "https://atlassian.design/components/button/", repository: "https://github.com/atlassian/atlaskit", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public @atlaskit npm packages under Apache 2.0 base licence with per-package licence files; some ADG-restricted packages. No purchase price stated on official pages."
  status: "unknown"
  evidence_ids: ["ev-001","ev-006"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Public @atlaskit npm packages downloadable per official Atlaskit get-started and Atlassian Frontend mirror README (base Apache 2.0; per-package restrictions apply, notably Atlassian Design Guidelines packages).
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Atlaskit packages version independently; confirm per-package terms for the versions you install."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "25.8.6"
  lts: null
  tracked_majors: [{"major": "25", "status": "current", "released_at": "2026-07-30"}]
fit:
  use_when:
    - {statement: "You are building a React product inside the Atlassian ecosystem and want its maintained components and tokens.", evidence_ids: ["ev-002"]}
    - {statement: "You need Atlassian-pattern components such as buttons, fields, navigation, and lozenges with accessibility support.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a single permissive licence covering every Atlaskit package without per-package checks.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not React or your design language is unrelated to Atlassian products.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Atlaskit brings Atlassian-grade React components, traded against many independently versioned packages and mixed licences.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Atlaskit components are React components consumed in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "MUI is a Material Design React library under MIT terms; Atlaskit follows Atlassian design patterns across many packages.", evidence_ids: ["ev-002"]}
  - target_id: "tech:styled-components"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Atlaskit frontend mirror README lists styled-components as a peer dependency to install with Atlaskit packages."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Review each Atlaskit package licence before use, sanitize user HTML rendered into components, and patch the many @atlaskit packages you install via npm audit."
evidence:
  - {id: "ev-001", claim: "The atlassian/atlaskit repository is the source for Atlaskit packages; exact licensing is mixed per package and was not pinned to a single SPDX identifier here.", source_url: "https://github.com/atlassian/atlaskit", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Atlaskit site describes Atlaskit React components, tokens, and per-package installation for Atlassian-style interfaces.", source_url: "https://atlaskit.atlassian.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Atlaskit @atlaskit/button package changelog page documents button package releases from Atlassian.", source_url: "https://atlaskit.atlassian.com/packages/button/changelog", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Atlaskit button changelog page lists button package release history used for tracked majors.", source_url: "https://atlaskit.atlassian.com/packages/button/changelog", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Atlaskit site provides the @atlaskit/button package page with installation and usage details for the Button component."
    source_url: "https://atlaskit.atlassian.com/packages/button"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://bitbucket.org/atlassian/atlassian-frontend-mirror/raw/master/README.md). New angles checked this session: https://www.atlassian.com/software/atlaskit r…'
    source_url: https://bitbucket.org/atlassian/atlassian-frontend-mirror/raw/master/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Atlassian frontend mirror README lists styled-components among the peer dependencies to install alongside React packages."
    source_url: "https://bitbucket.org/atlassian/atlassian-frontend-mirror/raw/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence terms applicable to a given Atlaskit package and version were not pinned in this revision."
  - "Exact latest stable patch versions per package were not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@atlaskit/button"
  install_command: "npm install @atlaskit/button"
  module_formats: ["esm"]
  typescript_types: "bundled"
  runtime_requirements: "React application"
---

# Atlassian Atlaskit

## Overview
Atlaskit is Atlassian's React component library collection, developed for Jira, Confluence, and related products. It is published as many per-component npm packages sharing tokens, icons, and patterns, so applications install only the Atlaskit packages they use.

Licensing varies by package, so Atlaskit is adopted package-by-package after checking the terms for the exact versions installed.

## When to use
- React products built to Atlassian design patterns inside or alongside Atlassian tooling.
- Teams wanting maintained Atlassian components without copying product UI code.

## When to avoid
- Stacks requiring one uniform open-source licence across the whole component set.
- Non-React applications or designs unrelated to Atlassian patterns.

## Installation and setup
```bash
npm install @atlaskit/button
```

## Configuration and usage
Render an Atlaskit Button in React (install each Atlaskit package you use):

```tsx
import Button from "@atlaskit/button";

export const SaveButton = () => <Button appearance="primary">Save</Button>;
```

## Limitations and trade-offs
- Many packages version independently, creating upgrade and peer-dependency coordination work.
- Per-package licences must be checked; there is no single Atlaskit licence to assume.
- Atlassian visual patterns may clash with a non-Atlassian brand system.

## Security and trust
- Check licence terms for every @atlaskit package and version you ship.
- Sanitize user HTML passed into components and keep Atlaskit packages patched.
- License status is unknown in SPDX terms (see ev-001); product claims are evidenced by ev-002.

## Version notes
- Atlaskit packages release independently and frequently; pin the set together and read changelogs before upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The atlassian/atlaskit repository is the source for Atlaskit packages; exact licensing is mixed per package and was not pinned to a single SPDX identifier here. | https://github.com/atlassian/atlaskit | 2026-12-11 |
| `ev-002` | The official Atlaskit site describes Atlaskit React components, tokens, and per-package installation for Atlassian-style interfaces. | https://atlaskit.atlassian.com | 2026-12-11 |

**Unknowns:** Exact licence terms applicable to a given Atlaskit package and version were not pinned in this revision. Exact latest stable patch versions per package were not verified in this revision.
