---
schema_version: "2.0.0"
id: "tech:watchfiles"
record_revision: 3
kind: "library"
name: "watchfiles"
aliases: []
summary: "Simple, modern and high performance file watching and code reload in python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "watchfiles", github_repo: "samuelcolvin/watchfiles"}
links:
  official_site: "https://watchfiles.helpmanual.io"
  documentation: "https://github.com/samuelcolvin/watchfiles/blob/HEAD/README.md"
  repository: "https://github.com/samuelcolvin/watchfiles"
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
  note: "Listed on the PyPI registry at version 1.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-03-23"}, {major: "1", status: "current", released_at: "2024-11-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Simple, modern and high performance file watching and code reload in python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anyio
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:watchdog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Watchfiles and watchdog both monitor filesystem events in Python; watchfiles emphasizes speed and code-reload use cases."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Watchfiles is a Python package whose pyproject declares anyio>=3.0.0 as a dependency for async file watching."
    status: "conditional"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official samuelcolvin/watchfiles LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/samuelcolvin/watchfiles/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official samuelcolvin/watchfiles release v1.3.0 confirms version 1.3.0.", source_url: "https://github.com/samuelcolvin/watchfiles/releases/tag/v1.3.0", source_tier: "tier1_official_primary", version_scope: "1.3.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official watchfiles pyproject.toml manifest at HEAD names the project watchfiles and describes file watching and code reload in Python.", source_url: "https://raw.githubusercontent.com/samuelcolvin/watchfiles/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official samuelcolvin/watchfiles releases page publishes the 1.x release history."
    source_url: "https://github.com/samuelcolvin/watchfiles/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official samuelcolvin/watchfiles repository hosts the source code for watchfiles."
    source_url: "https://github.com/samuelcolvin/watchfiles"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official watchfiles pyproject.toml manifest at HEAD lists anyio>=3.0.0 among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/samuelcolvin/watchfiles/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "watchfiles"
  install_command: "pip install watchfiles"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: samuelcolvin
  type: unknown
  url: https://github.com/samuelcolvin
---

# watchfiles

## Overview
Simple, modern and high performance file watching and code reload in python.

## When to use
- You are working on a pypi project and need: Simple, modern and high performance file watching and code reload in python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install watchfiles
```

## Configuration and usage
See the upstream documentation at https://watchfiles.helpmanual.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists watchfiles version 1.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/watchfiles/json | 2026-12-12 |
| `ev-002` | Demand evidence: 424,132,587 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/watchfiles | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
