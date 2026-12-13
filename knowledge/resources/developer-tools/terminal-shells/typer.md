---
schema_version: "2.0.0"
id: "tech:typer"
record_revision: 2
kind: "library"
name: "Typer"
aliases: []
summary: "Build great CLIs from Python type hints, using Click under the hood."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {pypi_package: "typer", github_repo: "fastapi/typer"}
links:
  official_site: "https://typer.tiangolo.com"
  documentation: null
  repository: "https://github.com/fastapi/typer"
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
  note: "Listed on the PyPI registry at version 0.29.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.29.3", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2019-12-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Build great CLIs from Python type hints, using Click under the hood."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:click", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Typer's official documentation states that since version 0.26.0 Typer has vendored Click instead of installing it as a third-party package.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Typer builds great CLIs based on Python type hints.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists typer version 0.29.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/typer/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.29.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 323,268,745 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/typer", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/typer/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "requires tie to tech:click documented: Typer's official documentation states that since version 0.26.0 Typer has vendored Click instead of installing it as a third-party package.", "source_url": "https://typer.tiangolo.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms typer module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/typer/json","source_tier":"tier2_registry_advisory","version_scope":"0.29.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:typer: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/fastapi/typer).'
    source_url: https://github.com/fastapi/typer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:typer: PyPI requires_dist of typer@0.29.3: pydantic>=2.5.3 (source: https://pypi.org/pypi/typer/json).'
    source_url: https://pypi.org/pypi/typer/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:typer: PyPI requires_dist of typer@0.29.3: rich>=13.8.0 (source: https://pypi.org/pypi/typer/json).'
    source_url: https://pypi.org/pypi/typer/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:typer: PyPI requires_dist of typer@0.29.3: colorama; platform_system == "Windows" (source: https://pypi.org/pypi/typer/json).'
    source_url: https://pypi.org/pypi/typer/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "typer"
  install_command: "pip install typer"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: fastapi
  type: company
  url: https://github.com/fastapi
---

# Typer

## Overview
Build great CLIs from Python type hints, using Click under the hood.

## When to use
- You are working on a pypi project and need: Build great CLIs from Python type hints, using Click under the hood.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install typer
```

## Configuration and usage
See the upstream documentation at https://typer.tiangolo.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.29.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists typer version 0.29.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/typer/json | 2026-12-12 |
| `ev-002` | Demand evidence: 323,268,745 PyPI downloads last month (pypistats.org). | pypistats.org/packages/typer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
