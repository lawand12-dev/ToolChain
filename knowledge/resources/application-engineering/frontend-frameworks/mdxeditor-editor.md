---
schema_version: "2.0.0"
id: "tech:mdxeditor-editor"
record_revision: 3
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
  documentation: "https://github.com/mdx-editor/editor/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official mdx-editor/editor LICENSE file states MIT license terms for @mdxeditor/editor.", source_url: "https://github.com/mdx-editor/editor/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mdx-editor/editor README presents MDXEditor: MDXEditor React markdown editor with MDX support.", source_url: "https://github.com/mdx-editor/editor/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mdx-editor/editor release v4.6.3 confirms version 4.6.3 of @mdxeditor/editor.", source_url: "https://github.com/mdx-editor/editor/releases/tag/v4.6.3", source_tier: "tier1_official_primary", version_scope: "4.6.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mdx-editor/editor repository presents MDXEditor under the mdx-editor account."
    source_url: "https://github.com/mdx-editor/editor"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mdx-editor/editor package.json lists @radix-ui/react-dialog among the dependencies of @mdxeditor/editor."
    source_url: "https://github.com/mdx-editor/editor/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mdx-editor/editor package.json lists classnames among the dependencies of @mdxeditor/editor."
    source_url: "https://github.com/mdx-editor/editor/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mdx-editor/editor package.json lists js-yaml among the dependencies of @mdxeditor/editor."
    source_url: "https://github.com/mdx-editor/editor/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official mdx-editor/editor package.json lists lexical among the dependencies of @mdxeditor/editor."
    source_url: "https://github.com/mdx-editor/editor/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mdx-editor/editor package.json lists mdast-util-from-markdown among the dependencies of @mdxeditor/editor."
    source_url: "https://github.com/mdx-editor/editor/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official mdx-editor/editor package.json lists react-hook-form among the dependencies of @mdxeditor/editor."
    source_url: "https://github.com/mdx-editor/editor/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
