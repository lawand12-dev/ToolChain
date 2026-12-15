---
schema_version: "2.0.0"
id: "tech:hypothesis"
record_revision: 2
kind: "library"
name: "Hypothesis"
aliases: ["hypothesis-python"]
summary: "Hypothesis is a Python property-based testing library that generates diverse example inputs to find counterexamples for invariants and shrinks failures."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "python", "testing", "unit-testing", "local-first"]
maintainer:
  name: "HypothesisWorks"
  type: "community"
  url: "https://hypothesis.works"
external_ids:
  github_repo: "HypothesisWorks/hypothesis"
links:
  official_site: "https://hypothesis.works"
  documentation: "https://hypothesis.readthedocs.io/en/latest/"
  repository: "https://github.com/HypothesisWorks/hypothesis"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/HypothesisWorks/hypothesis/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source Python library."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Strategies generate and shrink examples; failing cases reproduce from the on-disk example database."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.173.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-03-10'
    - major: '1'
      status: eol
      released_at: '2015-03-27'
      snapshot_path: "knowledge/versions/tech-hypothesis/1.md"
      migration_url: "https://pypi.org/pypi/hypothesis/json"
    - major: '2'
      status: eol
      released_at: '2016-01-10'
      snapshot_path: "knowledge/versions/tech-hypothesis/2.md"
      migration_url: "https://pypi.org/pypi/hypothesis/json"
    - major: '3'
      status: eol
      released_at: '2016-02-17'
      snapshot_path: "knowledge/versions/tech-hypothesis/3.md"
      migration_url: "https://pypi.org/pypi/hypothesis/json"
    - major: '4'
      status: eol
      released_at: '2019-01-14'
      snapshot_path: "knowledge/versions/tech-hypothesis/4.md"
      migration_url: "https://pypi.org/pypi/hypothesis/json"
    - major: '5'
      status: unknown
      released_at: '2020-01-01'
    - major: '6'
      status: current
      released_at: '2021-01-08'
fit:
  use_when:
    - statement: "A Python codebase has invariants (parsers, codecs, arithmetic laws) that example-based tests miss edge cases for."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Only fixed examples are wanted, or the code under test needs deterministic scenario scripts rather than generated inputs."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Property tests find corner cases example tests miss, balanced against strategy design and database/shrink behaviour to learn."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hypothesis tests run as Python tests, commonly under pytest."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pytest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare generated property-based examples with fixed pytest examples and fixtures."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:sortedcontainers
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:hypercorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:watchdog
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:lark
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Strategies execute your Python code with generated inputs; run untrusted repositories in isolated CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "Hypothesis is released on GitHub under the Mozilla Public License 2.0."
    source_url: "https://github.com/HypothesisWorks/hypothesis"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Hypothesis documentation describes strategies, @given examples, and shrinking failing properties."
    source_url: "https://hypothesis.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official HypothesisWorks/hypothesis release v6.173.2 confirms latest stable version 6.173.2."
    source_url: "https://github.com/HypothesisWorks/hypothesis/releases/tag/v6.173.2"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official HypothesisWorks/hypothesis releases page publishes the Hypothesis release history used for tracked majors, including the 6.x line."
    source_url: "https://github.com/HypothesisWorks/hypothesis/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares sortedcontainers>=2.1.0,<3.0.0 as a core dependency."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares click>=7.0 under extra \"cli\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares rich>=9.0.0 under extra \"cli\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares python-dateutil>=1.4 under extra \"dateutil\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares django>=5.2 under extra \"django\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares hypercorn>=0.14.0 under extra \"fuzz\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares psutil>=3.0.0 under extra \"fuzz\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares pytest>=4.6 under extra \"pytest\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares trio>=0.22.1 under extra \"fuzz\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares watchdog>=4.0.0 under extra \"watchdog\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares lark>=0.10.1 under extra \"lark\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares numpy>=1.23.2 under extra \"numpy\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares pandas>=1.5 under extra \"pandas\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official HypothesisWorks/hypothesis hypothesis/pyproject.toml at tag v6.173.2 declares pytz>=2014.1 under extra \"pytz\"."
    source_url: "https://github.com/HypothesisWorks/hypothesis/blob/v6.173.2/hypothesis/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "6.173.2"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official HypothesisWorks/hypothesis releases page lists Hypothesis releases with their publication dates."
    source_url: "https://github.com/HypothesisWorks/hypothesis/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Hypothesis version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Example-database and derandomize settings affect reproducibility in CI and need per-project conventions."
spec:
  package_ecosystem: "pypi"
  package_name: "hypothesis"
  install_command: "pip install hypothesis"
  module_formats: ["wheel"]
---

# Hypothesis

## Overview
Hypothesis is a property-based testing library for Python: you state an invariant and provide strategies that generate inputs. Hypothesis runs many generated examples, reports counterexamples, and shrinks them to minimal failing cases that are saved in the example database for replay.

## When to use
- Parsers, serializers, date/number handling, and algebraic properties where generated edge cases matter.
- Regression-proofing bug fixes by turning a found counterexample into a permanent property test.

## When to avoid
- UI/browser flows and workflows needing scripted steps; Hypothesis generates data, not user journeys.
- Teams unwilling to design strategies and invariants; fixed examples may be cheaper.

## Installation and setup
Install Hypothesis from PyPI (pytest integration is included):

```bash
pip install hypothesis
pytest --version
```

## Configuration and usage
State a property and let Hypothesis generate inputs:

```python
from hypothesis import given
from hypothesis import strategies as st

@given(st.integers(), st.integers())
def test_add_commutative(a, b):
    assert add(a, b) == add(b, a)
```

Run the test under pytest; failures show a shrunk counterexample.

## Limitations and trade-offs
- Poor strategies generate unrealistic or uninteresting inputs; invest in domain-shaped strategies.
- The example database pins failing cases locally; manage it deliberately in CI instead of ignoring it.

## Security and trust
- Generated inputs execute your code paths, including parsers of hostile data; keep runs sandboxed.
- Pin Hypothesis versions and review strategy code like any test code.

## Version notes
- Hypothesis releases frequently; strategies and settings can change between versions, so pin and re-run the suite on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hypothesis is released on GitHub under the Mozilla Public License 2.0. | https://github.com/HypothesisWorks/hypothesis | 2026-12-11 |
| `ev-002` | Official Hypothesis documentation describes strategies, @given examples, and shrinking failing properties. | https://hypothesis.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Hypothesis version was not pinned in this entry; check PyPI/GitHub releases before pinning. Example-database and derandomize settings affect reproducibility in CI and need per-project conventions.
