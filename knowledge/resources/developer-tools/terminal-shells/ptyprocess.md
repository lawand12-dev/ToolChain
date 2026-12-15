---
schema_version: "2.0.0"
id: "tech:ptyprocess"
record_revision: 3
kind: "library"
name: "ptyprocess"
aliases: []
summary: ptyprocess lets you launch a subprocess in a pseudo terminal (pty) and interact with both the process and its pty, for cases where piping stdin and stdout is not enough.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "ptyprocess", github_repo: "pexpect/ptyprocess"}
links:
  official_site: null
  documentation: https://ptyprocess.readthedocs.io/en/latest/
  repository: "https://github.com/pexpect/ptyprocess"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-10-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Run a subprocess in a pseudo terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pexpect
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "ptyprocess is a Python library for launching subprocesses in a pseudo terminal."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:pip"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ptyprocess is installed as a Python package with pip."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pexpect/ptyprocess LICENSE file states ISC License terms for ptyprocess.", source_url: "https://raw.githubusercontent.com/pexpect/ptyprocess/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pexpect/ptyprocess release 0.7.0 confirms ptyprocess version 0.7.0.", source_url: "https://github.com/pexpect/ptyprocess/releases/tag/0.7.0", source_tier: "tier1_official_primary", version_scope: "0.7.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pexpect/ptyprocess repository presents ptyprocess: launching a subprocess in a pseudo terminal.", source_url: "https://github.com/pexpect/ptyprocess", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ptyprocess documentation describes launching a subprocess in a pseudo terminal."
    source_url: "https://ptyprocess.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pexpect/ptyprocess repository is the canonical source repository for ptyprocess."
    source_url: "https://github.com/pexpect/ptyprocess"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pexpect/ptyprocess). README.rst: ''Launch a subprocess in a pseudo terminal (pty), and interact with both the process and its pty.'' and ''Sometimes, piping stdin and stdou…'
    source_url: https://github.com/pexpect/ptyprocess
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Pexpect API documentation describes spawn interaction with a pseudo-terminal subprocess."
    source_url: "https://pexpect.readthedocs.io/en/stable/api/pexpect.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ptyprocess"
  install_command: "pip install ptyprocess"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Thomas Kluyver
  type: unknown
---

# ptyprocess

## Overview
Run a subprocess in a pseudo terminal.

## When to use
- You are working on a pypi project and need: Run a subprocess in a pseudo terminal.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ptyprocess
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
- Latest stable recorded at creation: 0.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ptyprocess version 0.7.0 under license ISC (accessed 2026-12-12). | pypi.org/pypi/ptyprocess/json | 2026-12-12 |
| `ev-002` | Demand evidence: 144,053,508 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/ptyprocess | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
