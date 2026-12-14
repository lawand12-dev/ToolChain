---
schema_version: "2.0.0"
id: "tech:rich"
record_revision: 2
kind: "library"
name: "Rich"
aliases: []
summary: "Rich text, tables, progress bars, syntax highlighting and Markdown rendering for terminals."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {pypi_package: "rich", github_repo: "Textualize/rich"}
links:
  official_site: "https://rich.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/Textualize/rich"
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
  note: "Listed on the PyPI registry at version 15.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-11-10"},{"major":"1","status":"eol","released_at":"2020-05-03","snapshot_path":"knowledge/versions/tech-rich/1.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"2","status":"eol","released_at":"2020-06-07","snapshot_path":"knowledge/versions/tech-rich/2.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"3","status":"eol","released_at":"2020-06-28","snapshot_path":"knowledge/versions/tech-rich/3.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"4","status":"eol","released_at":"2020-07-23","snapshot_path":"knowledge/versions/tech-rich/4.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"5","status":"eol","released_at":"2020-08-02","snapshot_path":"knowledge/versions/tech-rich/5.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"6","status":"eol","released_at":"2020-08-25","snapshot_path":"knowledge/versions/tech-rich/6.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"7","status":"eol","released_at":"2020-09-18","snapshot_path":"knowledge/versions/tech-rich/7.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"8","status":"eol","released_at":"2020-10-03","snapshot_path":"knowledge/versions/tech-rich/8.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"9","status":"eol","released_at":"2020-10-18","snapshot_path":"knowledge/versions/tech-rich/9.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"10","status":"eol","released_at":"2021-03-27","snapshot_path":"knowledge/versions/tech-rich/10.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"11","status":"eol","released_at":"2022-01-09","snapshot_path":"knowledge/versions/tech-rich/11.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"12","status":"eol","released_at":"2022-03-10","snapshot_path":"knowledge/versions/tech-rich/12.md","migration_url":"https://pypi.org/pypi/rich/json"},{"major":"13","status":"unknown","released_at":"2022-12-30"},{"major":"14","status":"unknown","released_at":"2025-03-30"},{"major":"15","status":"current","released_at":"2026-04-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Rich text, tables, progress bars, syntax highlighting and Markdown rendering for terminals."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:markdown-it-py
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:pygments
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists rich version 15.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/rich/json", "source_tier": "tier2_registry_advisory", "version_scope": "15.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~588M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms rich module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rich/json","source_tier":"tier2_registry_advisory","version_scope":"15.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rich: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/rich/json).'
    source_url: https://pypi.org/pypi/rich/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:markdown-it-py for tech:rich: PyPI requires_dist of rich@15.0.0: markdown-it-py>=2.2.0 (source: https://pypi.org/pypi/rich/json).'
    source_url: https://pypi.org/pypi/rich/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:rich: PyPI requires_dist of rich@15.0.0: pygments<3.0.0,>=2.13.0 (source: https://pypi.org/pypi/rich/json).'
    source_url: https://pypi.org/pypi/rich/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/rich/json). pypi releases: major 0 last published 2020-04-28; major 11 first published 2022-01-09; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/rich/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rich"
  install_command: "pip install rich"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Will McGugan
  type: unknown
---

# Rich

## Overview
Rich text, tables, progress bars, syntax highlighting and Markdown rendering for terminals.

## When to use
- You are working on a pypi project and need: Rich text, tables, progress bars, syntax highlighting and Markdown rendering for terminals.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rich
```

## Configuration and usage
See the upstream documentation at https://rich.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 15.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rich version 15.0.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/rich/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~588M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
