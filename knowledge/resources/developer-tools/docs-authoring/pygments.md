---
schema_version: "2.0.0"
id: "tech:pygments"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pygments version 2.21.0 under license BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pygments/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.21.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~1.20B PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pygments module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pygments/json","source_tier":"tier2_registry_advisory","version_scope":"2.21.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pygments: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pygments/json).'
    source_url: https://pypi.org/pypi/pygments/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:pygments: PyPI requires_dist of pygments@2.21.0: colorama>=0.4.6; extra == "windows-terminal" (source: https://pypi.org/pypi/pygments/json).'
    source_url: https://pypi.org/pypi/pygments/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pygments/json). pypi releases: major 0 last published 2008-08-24; major 2 first published 2014-10-16; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/pygments/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
