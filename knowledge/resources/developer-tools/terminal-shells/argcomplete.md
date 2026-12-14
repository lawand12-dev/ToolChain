---
schema_version: "2.0.0"
id: "tech:argcomplete"
record_revision: 2
kind: "library"
name: "argcomplete"
aliases: []
summary: Argcomplete provides easy, extensible command line tab completion of arguments, including Bash/zsh tab completion for argparse, for Python applications.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "argcomplete", github_repo: "kislyuk/argcomplete"}
links:
  official_site: "https://kislyuk.github.io/argcomplete"
  documentation: null
  repository: "https://github.com/kislyuk/argcomplete"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.9.1", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-03-19"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Bash tab completion for argparse."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pexpect
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists argcomplete version 3.9.1 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/argcomplete/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.9.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 66,491,737 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/argcomplete", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/argcomplete/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms argcomplete module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/argcomplete/json","source_tier":"tier2_registry_advisory","version_scope":"3.9.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:argcomplete: maintainer.name, maintainer.type (source: https://pypi.org/pypi/argcomplete/json).'
    source_url: https://pypi.org/pypi/argcomplete/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:argcomplete: PyPI requires_dist of argcomplete@3.9.1: coverage; extra == "test" (source: https://pypi.org/pypi/argcomplete/json).'
    source_url: https://pypi.org/pypi/argcomplete/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:argcomplete: PyPI requires_dist of argcomplete@3.9.1: mypy; extra == "test" (source: https://pypi.org/pypi/argcomplete/json).'
    source_url: https://pypi.org/pypi/argcomplete/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pexpect for tech:argcomplete: PyPI requires_dist of argcomplete@3.9.1: pexpect; extra == "test" (source: https://pypi.org/pypi/argcomplete/json).'
    source_url: https://pypi.org/pypi/argcomplete/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:argcomplete: PyPI requires_dist of argcomplete@3.9.1: ruff; extra == "test" (source: https://pypi.org/pypi/argcomplete/json).'
    source_url: https://pypi.org/pypi/argcomplete/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:argcomplete: PyPI requires_dist of argcomplete@3.9.1: wheel; extra == "test" (source: https://pypi.org/pypi/argcomplete/json).'
    source_url: https://pypi.org/pypi/argcomplete/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/kislyuk/argcomplete). README.rst heading: ''argcomplete - Bash/zsh tab completion for argparse'' and ''Argcomplete provides easy, extensible command line tab completion of…'
    source_url: https://github.com/kislyuk/argcomplete
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "argcomplete"
  install_command: "pip install argcomplete"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Andrey Kislyuk
  type: unknown
---

# argcomplete

## Overview
Bash tab completion for argparse.

## When to use
- You are working on a pypi project and need: Bash tab completion for argparse.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install argcomplete
```

## Configuration and usage
See the upstream documentation at https://kislyuk.github.io/argcomplete; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists argcomplete version 3.9.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/argcomplete/json | 2026-12-12 |
| `ev-002` | Demand evidence: 66,491,737 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/argcomplete | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
