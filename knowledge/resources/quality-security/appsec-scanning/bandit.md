---
schema_version: "2.0.0"
id: "tech:bandit"
record_revision: 2
kind: "developer_tool"
name: "Bandit"
aliases: ["pycqa-bandit"]
summary: "Python security linter from PyCQA that finds common security issues in Python code — weak cryptography, shell injection, unsafe deserialization, and hardcoded passwords."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "python", "security", "sast", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "PyCQA"
  type: "community"
  url: "https://bandit.readthedocs.io"
external_ids:
  github_repo: "PyCQA/bandit"
links:
  official_site: "https://bandit.readthedocs.io/en/latest/"
  documentation: "https://bandit.readthedocs.io/en/latest/man/bandit.html"
  repository: "https://github.com/PyCQA/bandit"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/PyCQA/bandit/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source security linter maintained by PyCQA."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "AST-based checks (Bxxx); Ruff ships compatible `S` rules, but standalone Bandit supports profiles and baselines."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.4"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-08-16"
fit:
  use_when:
    - statement: "A Python codebase wants a dedicated security lint gate for dangerous calls (subprocess shell=True, pickle, weak hashes, eval)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need general linting/formatting (Ruff covers much of this) or deep dataflow SAST (use Semgrep/CodeQL)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Focused, well-known Python security checks with baselines, balanced against AST-only detection without cross-function dataflow."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bandit analyses Python source for security-relevant patterns."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruff"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ruff's S rule set mirrors Bandit checks; standalone Bandit offers profiles and baselines."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pre-commit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bandit documentation describes running Bandit through pre-commit hooks."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "AST analysis without executing target code by default; safe for untrusted pull requests in CI."
evidence:
  - id: "ev-001"
    claim: "Bandit is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/PyCQA/bandit/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains Bandit checks, profiles, baselines, and running bandit from the command line."
    source_url: "https://bandit.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official PyCQA/bandit release 1.9.4 confirms latest stable version 1.9.4."
    source_url: "https://github.com/PyCQA/bandit/releases/tag/1.9.4"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.4"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official PyCQA/bandit releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/PyCQA/bandit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Bandit configuration documentation explains using Bandit via pre-commit with a pre-commit configuration."
    source_url: "https://bandit.readthedocs.io/en/latest/config.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Bandit version was not pinned in this entry; check PyPI releases before pinning."
  - "Overlap and parity with Ruff's S rules change per release and should be compared for your rule set."
spec:
  interface: "cli"
  install_methods: ["pip", "uv"]
  primary_workflows: ["security_linting", "ci_security_gate", "baseline_reporting"]
  config_files: [".bandit.yaml", "pyproject.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Bandit

## Overview
Bandit is PyCQA's security linter for Python: it walks the AST looking for patterns such as `subprocess` with `shell=True`, `pickle` loading, weak random/hash use, hardcoded passwords, and `eval`/`exec`, reporting severity and confidence per finding.

## When to use
- Python services gating dangerous API usage in CI with baselines for legacy findings.
- Teams needing Bandit-specific profiles/plugins beyond Ruff's mirrored S rules.

## When to avoid
- Deep interprocedural taint tracking; Bandit is pattern/AST-based, not a full dataflow SAST.
- Non-Python languages or runtime DAST testing.

## Installation and setup
Install Bandit as a dev dependency:

```bash
pip install bandit
bandit --version
# uv-managed projects: uv add --dev bandit
```

## Configuration and usage
Scan a package and write a baseline for existing findings:

```
bandit -r src/ -f json -o bandit-report.json
# Create a baseline, then gate only on new issues:
bandit -r src/ -b bandit-baseline.json -f json -o bandit-report.json
```

```bash
bandit -r src/
```

## Limitations and trade-offs
- AST pattern checks miss indirect flows (tainted data through helper layers) that dataflow SAST catches.
- Legacy codebases need a baseline or nosec triage pass before the gate can go red/green.

## Security and trust
- Analysis is static and does not import target code, so it is safe on untrusted pull requests.
- Treat `# nosec` suppressions as security waivers requiring justification and review.

## Version notes
- Not pinned here; pin Bandit in dev dependencies and rebuild baselines deliberately on major upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Bandit is released on GitHub under the Apache-2.0 license. | https://github.com/PyCQA/bandit/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation explains Bandit checks, profiles, baselines, and running bandit from the command line. | https://bandit.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable Bandit version was not pinned in this entry; check PyPI releases before pinning. Overlap and parity with Ruff's S rules change per release and should be compared for your rule set.
