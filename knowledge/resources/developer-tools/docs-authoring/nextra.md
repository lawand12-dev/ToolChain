---
schema_version: "2.0.0"
id: "tech:nextra"
record_revision: 2
kind: "developer_tool"
name: "nextra"
aliases: []
summary: Nextra is a simple, powerful and flexible site generation framework with everything you love from Next.js.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "nextra", github_repo: "shuding/nextra"}
links:
  official_site: null
  documentation: https://nextra.site
  repository: "https://github.com/shuding/nextra"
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
  note: "Listed on the npm registry at version 4.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.6.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Next.js and MDX based site generator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:docusaurus", relation: "alternative_to", status: "conditional", conditions: "Nextra is a Next.js and MDX based site generator, while Docusaurus is a React-based static documentation site generator with MDX content, docs versioning and i18n.", evidence_ids: ["ev-001"]}
  - target_id: tech:headless-ui
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:fast-glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:katex
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:mdast-util-from-markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:rehype-raw
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:remark-gfm
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:shiki
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists nextra version 4.6.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/nextra", "source_tier": "tier2_registry_advisory", "version_scope": "4.6.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 478,472 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/nextra", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:nextra: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/shuding/nextra).'
    source_url: https://github.com/shuding/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:headless-ui for tech:nextra: npm registry dependencies of nextra@4.6.1: @headlessui/react ^2.1.2 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:clsx for tech:nextra: npm registry dependencies of nextra@4.6.1: clsx ^2.1.0 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:fast-glob for tech:nextra: npm registry dependencies of nextra@4.6.1: fast-glob ^3.3.2 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:katex for tech:nextra: npm registry dependencies of nextra@4.6.1: katex ^0.16.21 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:mdast-util-from-markdown for tech:nextra: npm registry dependencies of nextra@4.6.1: mdast-util-from-markdown ^2.0.1 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:rehype-raw for tech:nextra: npm registry dependencies of nextra@4.6.1: rehype-raw ^7.0.0 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:remark-gfm for tech:nextra: npm registry dependencies of nextra@4.6.1: remark-gfm ^4.0.0 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:shiki for tech:nextra: npm registry dependencies of nextra@4.6.1: shiki ^3.2.1 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:nextra: npm registry dependencies of nextra@4.6.1: yaml ^2.3.2 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:nextra: npm registry dependencies of nextra@4.6.1: zod ^4.1.12 (source: https://registry.npmjs.org/nextra).'
    source_url: https://registry.npmjs.org/nextra
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/shuding/nextra). README for shuding/nextra describes “Next.js and MDX based site generator.” (heading: Nextra); install tokens seen: npm, pnpm.'
    source_url: https://github.com/shuding/nextra
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-015
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/shuding/nextra). README: ''Simple, powerful and flexible site generation framework with everything you love from Next.js.'''
    source_url: https://github.com/shuding/nextra
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: shuding
  type: unknown
  url: https://github.com/shuding
spec:
  interface: cli
  install_methods:
    - npm
    - pnpm
  primary_workflows:
    - nextjs_mdx_site_generation
    - documentation_site_builds
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# nextra

## Overview
Next.js and MDX based site generator.

## When to use
- You are working on a npm project and need: Next.js and MDX based site generator.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nextra
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nextra version 4.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/nextra | 2026-12-12 |
| `ev-002` | Demand evidence: 478,472 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nextra | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
