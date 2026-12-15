---
schema_version: "2.0.0"
id: "tech:nodeenv"
record_revision: 3
kind: "library"
name: "nodeenv"
aliases: []
summary: nodeenv is a tool to create isolated Node.js environments whose installation directories do not share libraries with other nodeenv environments.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "nodeenv", github_repo: "ekalinin/nodeenv"}
links:
  official_site: null
  documentation: https://ekalinin.github.io/nodeenv/
  repository: "https://github.com/ekalinin/nodeenv"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.12.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-04-17"}, {major: "1", status: "current", released_at: "2016-09-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Node.js virtual environment builder."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "nodeenv is a Python command-line tool installed with pip."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "nodeenv environments install Node.js together with its bundled npm package manager."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ekalinin/nodeenv LICENSE file states BSD license terms for nodeenv.", source_url: "https://raw.githubusercontent.com/ekalinin/nodeenv/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ekalinin/nodeenv release 1.12.0 confirms nodeenv version 1.12.0.", source_url: "https://github.com/ekalinin/nodeenv/releases/tag/1.12.0", source_tier: "tier1_official_primary", version_scope: "1.12.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ekalinin/nodeenv repository presents nodeenv: a tool to create isolated Node.js environments.", source_url: "https://github.com/ekalinin/nodeenv", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nodeenv documentation describes a tool to create isolated Node.js environments."
    source_url: "https://ekalinin.github.io/nodeenv/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ekalinin/nodeenv repository is the canonical source repository for nodeenv."
    source_url: "https://github.com/ekalinin/nodeenv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nodeenv README describes nodeenv as a tool to create isolated Node.js environments."
    source_url: "https://raw.githubusercontent.com/ekalinin/nodeenv/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/ekalinin/nodeenv). README.rst: ''nodeenv (node.js virtual environment) is a tool to create isolated node.js environments.'' and ''doesn''t share libraries with other node.js…'
    source_url: https://github.com/ekalinin/nodeenv
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "nodeenv"
  install_command: "pip install nodeenv"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Eugene Kalinin
  type: unknown
---

# nodeenv

## Overview
Node.js virtual environment builder.

## When to use
- You are working on a pypi project and need: Node.js virtual environment builder.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install nodeenv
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
- Latest stable recorded at creation: 1.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists nodeenv version 1.12.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/nodeenv/json | 2026-12-12 |
| `ev-002` | Demand evidence: 197,546,182 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/nodeenv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
