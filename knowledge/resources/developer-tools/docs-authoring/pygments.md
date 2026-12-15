---
schema_version: "2.0.0"
id: "tech:pygments"
record_revision: 3
kind: "library"
name: "Pygments"
aliases: []
summary: "Syntax highlighting package used by documentation generators, terminals and web highlighting."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: [open-source]
external_ids: {pypi_package: "pygments", github_repo: "pygments/pygments"}
links:
  official_site: "https://pygments.org/docs"
  documentation: "https://github.com/pygments/pygments/blob/HEAD/README.rst"
  repository: "https://github.com/pygments/pygments"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.21.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.21.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2006-10-30"},{"major":"1","status":"eol","released_at":"2008-11-23","snapshot_path":"knowledge/versions/tech-pygments/1.md","migration_url":"https://pypi.org/pypi/pygments/json"},{"major":"2","status":"current","released_at":"2014-11-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Syntax highlighting package used by documentation generators, terminals and web highlighting."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pygments is a syntax highlighting package written in Python."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:highlight-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pygments and highlight.js both provide syntax highlighting, in Python and JavaScript respectively."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pygments/pygments LICENSE file is the license text for Pygments (BSD-2-Clause).", source_url: "https://github.com/pygments/pygments/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pygments/pygments release 2.21.0 confirms version 2.21.0 of Pygments.", source_url: "https://github.com/pygments/pygments/releases/tag/2.21.0", source_tier: "tier1_official_primary", version_scope: "2.21.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD declares Pygments: Pygments is a syntax highlighting package written in Python.", source_url: "https://github.com/pygments/pygments/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pygments/pygments release 2.21.0 is part of the published release history for Pygments."
    source_url: "https://github.com/pygments/pygments/releases/tag/2.21.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.21.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml at HEAD lists colorama among Pygments's dependency fields."
    source_url: "https://github.com/pygments/pygments/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD presents Pygments as a generic syntax highlighter written in Python."
    source_url: "https://github.com/pygments/pygments/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pygments"
  install_command: "pip install pygments"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Matthäus G. Chajdas
  type: unknown
---

# Pygments

## Overview
Syntax highlighting package used by documentation generators, terminals and web highlighting.

## When to use
- You are working on a pypi project and need: Syntax highlighting package used by documentation generators, terminals and web highlighting.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pygments
```

## Configuration and usage
See the upstream documentation at https://pygments.org/docs; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.21.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pygments version 2.21.0 under license BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/pygments/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.20B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
