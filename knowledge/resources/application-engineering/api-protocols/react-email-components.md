---
schema_version: "2.0.0"
id: "tech:react-email-components"
record_revision: 3
kind: "library"
name: "Components"
aliases: []
summary: "React Email components for building email templates."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@react-email/components", github_repo: "resend/react-email"}
links:
  official_site: null
  documentation: https://react.email
  repository: "https://github.com/resend/react-email"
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
  note: "Listed on the npm registry at version 1.0.12 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.12", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-02-19"}, {major: "1", status: "current", released_at: "2025-11-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Email components for building email templates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "React Email components render inside React applications such as Next.js email routes."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:resend"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rendered React Email templates are sent through email sending APIs such as Resend."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official resend/react-email LICENSE.md file states MIT License terms for React Email.", source_url: "https://raw.githubusercontent.com/resend/react-email/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official resend/react-email release @react-email/components@1.0.12 confirms @react-email/components version 1.0.12.", source_url: "https://github.com/resend/react-email/releases/tag/%40react-email%2Fcomponents%401.0.12", source_tier: "tier1_official_primary", version_scope: "1.0.12", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official resend/react-email repository presents @react-email/components: React components for building email templates.", source_url: "https://github.com/resend/react-email", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official @react-email/components documentation describes React components for building email templates."
    source_url: "https://react.email"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official resend/react-email repository is the canonical source repository for @react-email/components."
    source_url: "https://github.com/resend/react-email"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official resend/react-email repository presents React Email for building email templates with React components."
    source_url: "https://github.com/resend/react-email"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-email/components"
  install_command: "npm install @react-email/components"
  module_formats: ["esm", "cjs"]
maintainer:
  name: zenorocha
  type: unknown
---

# Components

## Overview
React Email components for building email templates.

## When to use
- You are working on a npm project and need: React Email components for building email templates.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-email/components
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
- Latest stable recorded at creation: 1.0.12 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-email/components version 1.0.12 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-email%2fcomponents | 2026-12-12 |
| `ev-002` | Demand evidence: 11,693,523 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-email/components | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
