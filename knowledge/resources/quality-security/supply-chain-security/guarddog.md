---
schema_version: "2.0.0"
id: "tech:guarddog"
record_revision: 2
kind: "developer_tool"
name: "GuardDog"
aliases: ["datadog-guarddog"]
summary: "GuardDog is Datadog's open-source CLI that scans PyPI and npm packages for malicious-code indicators, typosquatting, and supply-chain risks using Semgrep rules."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "python", "security", "vulnerability-scanning", "sast", "cli-first", "ci-cd"]
maintainer:
  name: "Datadog"
  type: "company"
  url: "https://www.datadoghq.com"
external_ids:
  github_repo: "DataDog/guarddog"
links:
  official_site: null
  documentation: "https://github.com/DataDog/guarddog/blob/HEAD/README.md"
  repository: "https://github.com/DataDog/guarddog"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/DataDog/guarddog/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI from Datadog."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Static Semgrep rules over downloaded package artifacts (no execution of package code); supports PyPI and npm sources."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-11-24'
    - major: '1'
      status: unknown
      released_at: '2023-02-09'
    - major: '2'
      status: unknown
      released_at: '2024-07-19'
    - major: '3'
      status: current
      released_at: '2026-06-23'
fit:
  use_when:
    - statement: "A team wants to vet new PyPI/npm dependencies for malware indicators before adding them to a project."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "General CVE auditing of an existing lockfile (use OSV-Scanner/Trivy), or languages beyond PyPI/npm package sources."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Malware-focused static rules catch suspicious install behaviour, balanced against heuristic false positives needing review."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:osv-scanner"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare GuardDog malware-indicator scanning with OSV-Scanner vulnerability matching."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:snyk-cli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare GuardDog package vetting with Snyk CLI dependency testing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:semgrep"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GuardDog uses Semgrep rules to detect malicious package indicators in PyPI and npm packages."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "GuardDog downloads package artifacts and statically scans them locally without executing package code; still scan unknown packages in isolated environments."
evidence:
  - id: "ev-001"
    claim: "GuardDog is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/DataDog/guarddog"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The GuardDog repository documentation describes scanning PyPI and npm packages with Semgrep-based malicious-package rules."
    source_url: "https://github.com/DataDog/guarddog"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official DataDog/guarddog release v3.2.0 confirms latest stable version 3.2.0."
    source_url: https://github.com/DataDog/guarddog/releases/tag/v3.2.0
    source_tier: tier1_official_primary
    version_scope: "3.2.0"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Official DataDog/guarddog releases page publishes the 3.x release history used for tracked majors.'
    source_url: https://github.com/DataDog/guarddog/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official DataDog/guarddog README documents scanning PyPI and npm packages for malicious-package indicators.'
    source_url: https://github.com/DataDog/guarddog/blob/HEAD/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable GuardDog version was not pinned in this entry; check GitHub/PyPI releases before pinning."
  - "Rule/semgrep coverage updates between releases; re-scan critical dependencies after upgrading GuardDog."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "docker"]
  primary_workflows: ["package_malware_scan", "supply_chain_audit", "semgrep_scanning"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# GuardDog

## Overview
GuardDog, from Datadog, scans PyPI and npm packages for signs of malicious or suspicious code using Semgrep rules: typosquatting, install-script abuse, dangerous sinks (eval/exec, network exfiltration patterns), and obfuscation indicators. It downloads package artifacts and analyses them statically.

## When to use
- Vetting candidate third-party packages before adoption, as one signal beside downloads/maintenance checks.
- CI or scheduled audits flagging newly published versions of critical dependencies for review.

## When to avoid
- Lockfile CVE compliance reporting, which needs vulnerability-database matching (OSV-Scanner/Trivy).
- Non-PyPI/npm ecosystems (Go, crates, Maven) GuardDog does not scan.

## Installation and setup
Install GuardDog from PyPI, for example in an isolated environment:

```bash
pip install guarddog
guarddog --help
```

## Configuration and usage
Scan a package from PyPI or npm by name:

```
guarddog pypi requests
guarddog npm react
```

Review flagged rules manually; a clean scan lowers risk but never proves a package is benign.

## Limitations and trade-offs
- Heuristic malware rules produce false positives on legitimate build/install tooling; budget triage time.
- GuardDog complements, not replaces, pinning, lockfiles, and vendor review for critical dependencies.

## Security and trust
- GuardDog statically analyses downloaded artifacts without executing them; keep scans in isolated CI anyway.
- Network access is needed to fetch registry artifacts; mirror/proxy registries accordingly in restricted networks.

## Version notes
- GuardDog and its Semgrep ruleset update frequently; pin versions when using results as audit evidence.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GuardDog is released on GitHub under the Apache-2.0 license. | https://github.com/DataDog/guarddog | 2026-12-11 |
| `ev-002` | The GuardDog repository documentation describes scanning PyPI and npm packages with Semgrep-based malicious-package rules. | https://github.com/DataDog/guarddog | 2026-12-11 |

**Unknowns:** Exact latest stable GuardDog version was not pinned in this entry; check GitHub/PyPI releases before pinning. Rule/semgrep coverage updates between releases; re-scan critical dependencies after upgrading GuardDog.
