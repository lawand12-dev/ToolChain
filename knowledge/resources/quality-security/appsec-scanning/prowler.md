---
schema_version: "2.0.0"
id: "tech:prowler"
record_revision: 2
kind: "developer_tool"
name: "Prowler"
aliases: ["prowler-cloud"]
summary: "Prowler is an open-source cloud security tool that audits AWS, Azure, GCP, and Kubernetes environments against CIS benchmarks and compliance frameworks."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "python", "security", "vulnerability-scanning", "ci-cd", "cli-first", "kubernetes"]
maintainer:
  name: "Prowler"
  type: "company"
  url: "https://prowler.com"
external_ids:
  github_repo: "prowler-cloud/prowler"
links:
  official_site: "https://prowler.com"
  documentation: "https://docs.prowler.com"
  repository: "https://github.com/prowler-cloud/prowler"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/prowler-cloud/prowler/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; Prowler hosted app features are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs hundreds of checks with severity/compliance filtering and SARIF/HTML/CSV outputs for audit evidence."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.55.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2017-06-15'
    - major: '2'
      status: eol
      released_at: '2018-11-27'
      snapshot_path: "knowledge/versions/tech-prowler/2.md"
      migration_url: "https://api.github.com/repos/prowler-cloud/prowler/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2022-12-21'
    - major: '4'
      status: unknown
      released_at: '2024-04-04'
    - major: '5'
      status: current
      released_at: '2024-12-03'
fit:
  use_when:
    - statement: "A cloud team needs repeatable CIS/compliance audits of AWS/Azure/GCP accounts with read-only credentials in CI or locally."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Application-code SAST or container-image CVE scanning, which Prowler does not replace (pair Trivy/Semgrep)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad multi-cloud benchmark coverage in one CLI, balanced against credential scoping and noisy findings needing triage."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:checkov"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Prowler cloud-account audits with Checkov IaC policy scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prowler also audits Kubernetes cluster configuration."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Prowler CLI requires Python >=3.10, <3.14 per the official README."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_api_read_access", "outbound_network"]
  trust_notes: "Prowler uses your cloud credentials (use read-only auditor roles) and leaves your accounts unchanged; findings/reports are sensitive evidence."
evidence:
  - id: "ev-001"
    claim: "Prowler is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/prowler-cloud/prowler"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Prowler documentation describes auditing AWS, Azure, GCP, and Kubernetes against CIS and compliance checks."
    source_url: "https://docs.prowler.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official release tag 5.55.0 confirms prowler-cloud/prowler latest stable version 5.55.0 (released 2026-12-11)."
    source_url: https://github.com/prowler-cloud/prowler/releases/tag/5.55.0
    source_tier: tier1_official_primary
    version_scope: "5.55.0"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: "Official prowler-cloud/prowler releases list versioned releases and change history; major 5 remains current."
    source_url: https://github.com/prowler-cloud/prowler/releases
    source_tier: tier1_official_primary
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: "Official prowler-cloud/prowler release history dates major lines: 1.x from 2017, 2.x from 2018, 3.x from 2022, 4.x from 2024, 5.x from 2024-12-03."
    source_url: https://github.com/prowler-cloud/prowler/releases
    source_tier: tier1_official_primary
    version_scope: "5.x"
    observed_at: '2026-12-15'
  - id: ev-006
    claim: "Official Prowler README states the CLI requires Python >=3.10, <3.14."
    source_url: https://github.com/prowler-cloud/prowler/blob/master/README.md
    source_tier: tier1_official_primary
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Prowler version was not pinned in this entry; check GitHub releases before pinning."
  - "Hosted Prowler app/Hub features are separate from the open-source CLI; verify boundaries for your pinned version."
spec:
  interface: "cli"
  install_methods: ["pip", "docker", "brew"]
  primary_workflows: ["cloud_security_audit", "compliance_checks", "cis_benchmarks"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Prowler

## Overview
Prowler is an open-source cloud security auditing tool. It connects to AWS, Azure, Google Cloud, or Kubernetes with your credentials, runs checks mapped to CIS benchmarks and other compliance frameworks, and reports findings by severity with evidence for auditors.

## When to use
- Regular CIS-benchmark audits of cloud accounts, with read-only auditor IAM roles.
- CI/CD or scheduled jobs producing SARIF/HTML reports as compliance evidence.

## When to avoid
- Application SAST, secrets scanning in repos, or container-image CVE scanning (use dedicated tools).
- Running with write/admin cloud credentials when read-only audit access is sufficient.

## Installation and setup
Install Prowler from PyPI or your container runtime:

```bash
pip install prowler
prowler --version
```

## Configuration and usage
Configure read-only cloud credentials (for example AWS profiles/env vars), then audit:

```
prowler aws --severity high,critical
```

Tune checks/compliance output per `prowler aws --help` for your pinned version.

## Limitations and trade-offs
- Broad default checks produce many findings on real accounts; scope by severity/service and triage intentionally.
- Cloud APIs change quickly; Prowler upgrades often track provider service/check updates.

## Security and trust
- Use short-lived, read-only auditor credentials scoped to the audited accounts; do not reuse admin keys.
- Treat output reports as sensitive: they enumerate account misconfigurations an attacker would value.

## Version notes
- Prowler releases frequently as cloud services change; pin a version per audit cycle for comparable results.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Prowler is released on GitHub under the Apache-2.0 license. | https://github.com/prowler-cloud/prowler | 2026-12-11 |
| `ev-002` | Official Prowler documentation describes auditing AWS, Azure, GCP, and Kubernetes against CIS and compliance checks. | https://docs.prowler.com | 2026-12-11 |

**Unknowns:** Exact latest stable Prowler version was not pinned in this entry; check GitHub releases before pinning. Hosted Prowler app/Hub features are separate from the open-source CLI; verify boundaries for your pinned version.
