---
schema_version: "2.0.0"
id: "tech:checkov"
record_revision: 2
kind: "developer_tool"
name: "Checkov"
aliases: ["bridgecrew-checkov"]
summary: "IaC security scanner by Bridgecrew (Palo Alto Networks) that checks Terraform, CloudFormation, Kubernetes, Helm, and Dockerfiles for misconfigurations against policy-as-code rules."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "python", "security", "vulnerability-scanning", "iac", "ci-cd", "cli-first"]
maintainer:
  name: "Bridgecrew (Palo Alto Networks)"
  type: "company"
  url: "https://www.checkov.io"
external_ids:
  github_repo: "bridgecrewio/checkov"
links:
  official_site: "https://www.checkov.io"
  documentation: "https://www.checkov.io/1.Introduction/Quick%20Start.html"
  repository: "https://github.com/bridgecrewio/checkov"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/bridgecrewio/checkov/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source scanner; hosted Prisma Cloud features are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hundreds of built-in policies across IaC frameworks, with custom YAML policies and suppressions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.4.15"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2024-03-21"
fit:
  use_when:
    - statement: "Terraform/Kubernetes/CloudFormation repos need policy checks (public buckets, privileged pods, encryption) as a CI gate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need container-image CVE scanning (use Trivy) or application-code SAST (use Semgrep/CodeQL)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep IaC framework coverage and custom policies, balanced against noisy defaults that need framework-scoped tuning per repo."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Checkov's IaC policy depth with Trivy's combined container/IaC/secret scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Checkov scans Terraform plans and configurations for misconfigurations."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Checkov scans Kubernetes manifests for misconfigurations."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network"]
  trust_notes: "Parses IaC statically; online platform features are optional. Review suppressions so waived findings expire and stay justified."
evidence:
  - id: "ev-001"
    claim: "Checkov is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/bridgecrewio/checkov/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains installing Checkov and scanning IaC frameworks from the command line."
    source_url: "https://www.checkov.io/1.Introduction/Quick%20Start.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official bridgecrewio/checkov release 3.4.15 confirms latest stable version 3.4.15 published 2026-12-13."
    source_url: https://github.com/bridgecrewio/checkov/releases/tag/3.4.15
    source_tier: "tier1_official_primary"
    version_scope: "3.4.15"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official bridgecrewio/checkov releases publish the 3.x release history used for tracked majors."
    source_url: https://github.com/bridgecrewio/checkov/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Checkov documentation lists Terraform and Kubernetes among the infrastructure-as-code frameworks it scans."
    source_url: https://www.checkov.io/1.Welcome/What%20is%20Checkov.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Rego/custom-policy and platform feature boundaries between open-source Checkov and hosted Prisma Cloud need per-version checks."
spec:
  interface: "cli"
  install_methods: ["pip", "homebrew", "docker", "github_action"]
  primary_workflows: ["iac_misconfiguration_scan", "container_config_scan", "policy_checks", "sarif_reporting"]
  config_files: [".checkov.yaml", ".checkov.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Checkov

## Overview
Checkov scans infrastructure-as-code — Terraform (including plans), CloudFormation, ARM/Bicep, Kubernetes manifests, Helm charts, Dockerfiles, and GitHub Actions — against hundreds of built-in misconfiguration policies, with custom policies and justified suppressions.

## When to use
- Terraform/Kubernetes repos gating public exposure, missing encryption/logging, and privileged-container policies in CI.
- Platform teams codifying organisational IaC standards as custom Checkov policies.

## When to avoid
- Container image CVE scanning or dependency vulnerabilities; pair with Trivy.
- Application source SAST, which Checkov does not perform.

## Installation and setup
Install Checkov from PyPI or Homebrew:

```bash
pip install checkov
checkov --version
# macOS alternative: brew install checkov
```

## Configuration and usage
Scan a framework explicitly and emit a CI-friendly report:

```
checkov -d . --framework terraform --output sarif --output-file-path results.sarif
# Whole-repo scan (all supported frameworks):
checkov -d .
```

```bash
checkov -d . --framework terraform
```

## Limitations and trade-offs
- Default checks across every detected framework can flood first runs; scope `--framework` per repo.
- Suppressions (`checkov:skip`) without justification/expiry quietly accumulate risk debt.

## Security and trust
- Checkov parses IaC statically and needs no cloud credentials for local scans.
- Terraform plan scanning may embed sensitive values in output files; handle reports as sensitive artifacts.

## Version notes
- Not pinned here; policy packs update frequently, so pin a version in CI and review new-rule failures on upgrade.
- `latest_stable` is pinned to 3.4.15 from the official bridgecrewio/checkov release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Checkov is released on GitHub under the Apache-2.0 license. | https://github.com/bridgecrewio/checkov/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation explains installing Checkov and scanning IaC frameworks from the command line. | https://www.checkov.io/1.Introduction/Quick%20Start.html | 2026-12-11 |

**Unknowns:** Rego/custom-policy and platform feature boundaries between open-source Checkov and hosted Prisma Cloud need per-version checks.
