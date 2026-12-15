---
schema_version: "2.0.0"
id: "tech:wcwidth"
record_revision: 3
kind: "library"
name: "wcwidth"
aliases: []
summary: "Measures the displayed width of unicode strings in a terminal."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "wcwidth", github_repo: "jquast/wcwidth"}
links:
  official_site: null
  documentation: "https://github.com/jquast/wcwidth/blob/HEAD/README.rst"
  repository: "https://github.com/jquast/wcwidth"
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
  note: "Listed on the PyPI registry at version 0.9.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.9.6", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-05-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Measures the displayed width of unicode strings in a terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:rich"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rich measures terminal text width using wcwidth-style calculations when rendering console output."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:textual"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Textual terminal UIs rely on wcwidth measurements to lay out text in fixed-width terminal cells."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jquast/wcwidth LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/jquast/wcwidth/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jquast/wcwidth release 0.9.6 confirms version 0.9.6.", source_url: "https://github.com/jquast/wcwidth/releases/tag/0.9.6", source_tier: "tier1_official_primary", version_scope: "0.9.6", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official wcwidth pyproject.toml manifest at HEAD names the project wcwidth at version 0.9.6.", source_url: "https://raw.githubusercontent.com/jquast/wcwidth/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.9.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jquast/wcwidth releases page publishes the 0.x release history."
    source_url: "https://github.com/jquast/wcwidth/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jquast/wcwidth repository hosts the source code for wcwidth."
    source_url: "https://github.com/jquast/wcwidth"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official wcwidth pyproject.toml manifest at HEAD describes measuring the displayed width of unicode strings in a terminal."
    source_url: "https://raw.githubusercontent.com/jquast/wcwidth/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "wcwidth"
  install_command: "pip install wcwidth"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jquast
  type: unknown
  url: https://github.com/jquast
---

# wcwidth

## Overview
Measures the displayed width of unicode strings in a terminal.

## When to use
- You are working on a pypi project and need: Measures the displayed width of unicode strings in a terminal.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install wcwidth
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
- Latest stable recorded at creation: 0.9.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists wcwidth version 0.9.6 under license MIT (accessed 2026-12-12). | pypi.org/pypi/wcwidth/json | 2026-12-12 |
| `ev-002` | Demand evidence: 314,980,476 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/wcwidth | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
