---
schema_version: "2.0.0"
id: "tech:ant-design"
record_revision: 1
kind: "library"
name: "Ant Design"
aliases: ["antd", "Ant Design React"]
summary: "Enterprise-class React UI library with a complete component set, strong data-display components, and design guidance for back-office applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "javascript", "components", "accessibility"]
maintainer:
  name: "Ant Group"
  type: "company"
  url: "https://ant.design"
external_ids:
  context7_id: "/ant-design/ant-design"
  npm_package: "antd"
  purl: "pkg:npm/antd"
  github_repo: "ant-design/ant-design"
links:
  official_site: "https://ant.design"
  documentation: "https://ant.design/docs/react/getting-started/"
  repository: "https://github.com/ant-design/ant-design"
  changelog: null
  pricing: null
  security_advisories: null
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
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "6.7.3"
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2025-11-21"}]
  lts: null
fit:
  use_when:
    - {statement: "You are building enterprise back-office React apps needing tables, forms, trees, and complex data entry components.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants a coherent, documented design system with ConfigProvider theming from day one.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a minimal, unstyled primitive kit and plan to supply all visuals yourself.", evidence_ids: ["ev-002"]}
    - {statement: "Your product targets consumer mobile web where enterprise desktop component density feels heavy.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Comprehensive components accelerate enterprise UIs but add bundle size and opinionated visual defaults.", evidence_ids: ["ev-002"]}
    - {statement: "Its design language is distinctive, so heavy customization needs disciplined token overrides.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Ant Design components are React components consumed inside React applications.", evidence_ids: ["ev-002"]}
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Never render untrusted HTML through rich-text or description props without sanitization."
evidence:
  - {id: "ev-001", claim: "Ant Design is distributed under the MIT License in the ant-design/ant-design repository on GitHub.", source_url: "https://github.com/ant-design/ant-design/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Ant Design describes its purpose, installation, and core APIs at the official site.", source_url: "https://ant.design/docs/react/getting-started/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms antd latest stable version 6.7.3 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/antd","source_tier":"tier2_registry_advisory","version_scope":"6.7.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/antd", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/antd", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:clsx for tech:ant-design: npm registry dependencies of antd@6.7.3: ^2.1.1 (source: https://registry.npmjs.org/antd).'
    source_url: https://registry.npmjs.org/antd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dayjs for tech:ant-design: npm registry dependencies of antd@6.7.3: ^1.11.11 (source: https://registry.npmjs.org/antd).'
    source_url: https://registry.npmjs.org/antd
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "antd"
  install_command: "npm install antd"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Ant Design

## Overview
Ant Design provides a React UI library following the Ant Design specification, with components for layout, navigation, data entry, data display, and feedback. ConfigProvider centralizes locale, theme tokens, and global configuration.

## When to use
- You are building enterprise back-office React apps needing tables, forms, trees, and complex data entry components.
- Your team wants a coherent, documented design system with ConfigProvider theming from day one.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need a minimal, unstyled primitive kit and plan to supply all visuals yourself.
- Your product targets consumer mobile web where enterprise desktop component density feels heavy.

## Installation and setup
```bash
npm install antd
```

## Configuration and usage
```tsx
import { Button } from "antd";

export function SaveButton() {
  return <Button type="primary">Save</Button>;
}
```

## Limitations and trade-offs
- Comprehensive components accelerate enterprise UIs but add bundle size and opinionated visual defaults.
- Its design language is distinctive, so heavy customization needs disciplined token overrides.
- Bundle size and CSS footprint suit admin applications better than lightweight marketing pages.
- Strong visual opinions require theme token work when matching a divergent brand.

## Security and trust
- Never render untrusted HTML through rich-text or description props without sanitization.
- Keep antd and its icon dependency patched; audit transitive dependencies in enterprise builds.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Ant Design follows semantic versioning for the antd package.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | ant-design/ant-design LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://ant.design/docs/react/getting-started/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
