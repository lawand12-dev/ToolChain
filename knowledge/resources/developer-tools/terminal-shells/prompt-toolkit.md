---
schema_version: "2.0.0"
id: "tech:prompt-toolkit"
record_revision: 3
kind: "library"
name: "prompt_toolkit"
aliases: []
summary: "Library for building powerful interactive command lines in Python."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "prompt-toolkit", github_repo: "prompt-toolkit/python-prompt-toolkit"}
links:
  official_site: "https://python-prompt-toolkit.readthedocs.io/en/stable/"
  documentation: https://python-prompt-toolkit.readthedocs.io/
  repository: "https://github.com/prompt-toolkit/python-prompt-toolkit"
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
  note: "Listed on the PyPI registry at version 3.0.53 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.53","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-08-01"},{"major":"1","status":"unknown","released_at":"2016-05-05"},{"major":"2","status":"unknown","released_at":"2018-06-02"},{"major":"3","status":"current","released_at":"2019-11-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Library for building powerful interactive command lines in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:wcwidth
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "prompt_toolkit is a library for building powerful interactive command line applications in Python."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:textual"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "prompt-toolkit and Textual both build terminal interfaces in Python; prompt-toolkit provides line-editing prompts while Textual is a full TUI framework."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official prompt-toolkit/python-prompt-toolkit release 3.0.53 confirms latest stable version 3.0.53.", source_url: "https://github.com/prompt-toolkit/python-prompt-toolkit/releases/tag/3.0.53", source_tier: "tier1_official_primary", version_scope: "3.0.53", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official prompt-toolkit/python-prompt-toolkit LICENSE states BSD-style redistribution terms.", source_url: "https://raw.githubusercontent.com/prompt-toolkit/python-prompt-toolkit/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official README.rst describes prompt_toolkit as a library for building powerful interactive command line applications in Python.", source_url: "https://raw.githubusercontent.com/prompt-toolkit/python-prompt-toolkit/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official prompt-toolkit/python-prompt-toolkit repository contains the prompt-toolkit source code."
    source_url: "https://github.com/prompt-toolkit/python-prompt-toolkit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official prompt-toolkit/python-prompt-toolkit releases page publishes the 3.x release history."
    source_url: "https://github.com/prompt-toolkit/python-prompt-toolkit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at HEAD lists prompt_toolkit version 3.0.53 with dependency wcwidth>=0.1.4."
    source_url: "https://raw.githubusercontent.com/prompt-toolkit/python-prompt-toolkit/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.53"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for prompt-toolkit is published at https://python-prompt-toolkit.readthedocs.io/en/stable/."
    source_url: "https://python-prompt-toolkit.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "prompt-toolkit"
  install_command: "pip install prompt-toolkit"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jonathan Slenders
  type: unknown
---

# prompt_toolkit

## Overview
Library for building powerful interactive command lines in Python.

## When to use
- You are working on a pypi project and need: Library for building powerful interactive command lines in Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install prompt-toolkit
```

## Configuration and usage
See the upstream documentation at https://python-prompt-toolkit.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.53 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists prompt-toolkit version 3.0.53 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/prompt-toolkit/json | 2026-12-12 |
| `ev-002` | Demand evidence: 232,303,566 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/prompt-toolkit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
