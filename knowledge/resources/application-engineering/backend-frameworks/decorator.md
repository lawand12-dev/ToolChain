---
schema_version: "2.0.0"
id: "tech:decorator"
record_revision: 3
kind: "library"
name: "decorator"
aliases: []
summary: The decorator module makes it easy to define signature-preserving function decorators and decorator factories.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "decorator", github_repo: "micheles/decorator"}
links:
  official_site: null
  documentation: "https://github.com/micheles/decorator/blob/HEAD/README.rst"
  repository: "https://github.com/micheles/decorator"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "README says released under a two-clauses BSD license; repo states BSD-2-Clause; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.3.2","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2011-04-22"},{"major":"4","status":"eol","released_at":"2015-07-24","snapshot_path":"knowledge/versions/tech-decorator/4.md","migration_url":"https://pypi.org/pypi/decorator/json"},{"major":"5","status":"current","released_at":"2021-04-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Decorators for Humans."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:librosa
    relation: works_with
    status: conditional
    evidence_ids: ["ev-010"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The decorator module defines signature-preserving decorators for Python functions."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typeguard"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both deal with Python function signatures at runtime; decorator preserves signatures while typeguard checks annotations."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official decorator LICENSE.txt contains two-condition BSD terms, copyright Michele Simionato.", source_url: "https://github.com/micheles/decorator/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst states the goal of the decorator module is to make it easy to define signature-preserving function decorators and decorator factories.", source_url: "https://github.com/micheles/decorator/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "Official pricing page states: README says released under a two-clauses BSD license; repo states BSD-2-Clause; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/micheles/decorator", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official pyproject.toml describes decorator as Decorators for Humans, licensed BSD-2-Clause.", source_url: "https://github.com/micheles/decorator/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official README.rst provides installation instructions for the decorator module.", source_url: "https://github.com/micheles/decorator/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official pyproject.toml lists Michele Simionato as author of decorator."
    source_url: "https://github.com/micheles/decorator/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official micheles/decorator GitHub release 5.3.2 exists for decorator."
    source_url: "https://github.com/micheles/decorator/releases/tag/5.3.2"
    source_tier: "tier1_official_primary"
    version_scope: "5.3.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official README.rst states the decorator module also includes an implementation of multiple dispatch."
    source_url: "https://github.com/micheles/decorator/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/micheles/decorator). README.rst: ''The goal of the decorator module is to make it easy to define signature-preserving function decorators and decorator factories.'''
    source_url: https://github.com/micheles/decorator
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official librosa pyproject.toml lists decorator among librosa dependencies."
    source_url: "https://github.com/librosa/librosa/blob/main/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "decorator"
  install_command: "pip install decorator"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: micheles
  type: unknown
  url: https://github.com/micheles
---

# decorator

## Overview
Decorators for Humans.

## When to use
- You are working on a pypi project and need: Decorators for Humans.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install decorator
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists decorator version 5.3.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/decorator/json | 2026-12-12 |
| `ev-002` | Demand evidence: 157,206,777 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/decorator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
