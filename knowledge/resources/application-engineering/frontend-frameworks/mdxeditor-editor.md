---
schema_version: "2.0.0"
id: "tech:mdxeditor-editor"
record_revision: 2
kind: "library"
name: "MDXEditor"
aliases: []
summary: "MDXEditor React markdown editor with MDX support."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@mdxeditor/editor", github_repo: "mdx-editor/editor"}
links:
  official_site: "https://mdxeditor.dev/"
  documentation: null
  repository: "https://github.com/mdx-editor/editor"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.6.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.6.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-06-27"}, {major: "1", status: "unknown", released_at: "2023-09-16"}, {major: "2", status: "unknown", released_at: "2024-01-04"}, {major: "3", status: "unknown", released_at: "2024-04-22"}, {major: "4", status: "current", released_at: "2026-05-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MDXEditor React markdown editor with MDX support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:radix-ui
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:classnames
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lexical
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:mdast-util-from-markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:react-hook-form
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @mdxeditor/editor version 4.6.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@mdxeditor%2feditor", "source_tier": "tier2_registry_advisory", "version_scope": "4.6.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,081,486 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@mdxeditor/editor", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @mdxeditor/editor module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40mdxeditor%2Feditor","source_tier":"tier2_registry_advisory","version_scope":"4.6.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mdxeditor-editor: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:radix-ui for tech:mdxeditor-editor: npm registry dependencies of @mdxeditor/editor@4.6.3: ^1.1.11 (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:classnames for tech:mdxeditor-editor: npm registry dependencies of @mdxeditor/editor@4.6.3: ^2.3.2 (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:mdxeditor-editor: npm registry dependencies of @mdxeditor/editor@4.6.3: 4.3.2 (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lexical for tech:mdxeditor-editor: npm registry dependencies of @mdxeditor/editor@4.6.3: ^0.48.0 (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:mdast-util-from-markdown for tech:mdxeditor-editor: npm registry dependencies of @mdxeditor/editor@4.6.3: ^2.0.0 (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:react-hook-form for tech:mdxeditor-editor: npm registry dependencies of @mdxeditor/editor@4.6.3: ^7.56.1 (source: https://registry.npmjs.org/%40mdxeditor%2Feditor).'
    source_url: https://registry.npmjs.org/%40mdxeditor%2Feditor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@mdxeditor/editor"
  install_command: "npm install @mdxeditor/editor"
  module_formats: ["esm"]
maintainer:
  name: petyosi
  type: unknown
---

# MDXEditor

## Overview
MDXEditor React markdown editor with MDX support.

## When to use
- You are working on a npm project and need: MDXEditor React markdown editor with MDX support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @mdxeditor/editor
```

## Configuration and usage
See the upstream documentation at https://mdxeditor.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.6.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @mdxeditor/editor version 4.6.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@mdxeditor%2feditor | 2026-12-12 |
| `ev-002` | Demand evidence: 2,081,486 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@mdxeditor/editor | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
