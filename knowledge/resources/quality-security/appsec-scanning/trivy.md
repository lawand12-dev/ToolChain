---
schema_version: 2.0.0
id: tech:trivy
record_revision: 2
kind: developer_tool
name: Trivy
aliases:
  - Aqua Trivy
summary: All-in-one Apache-2.0 security scanner for container images, lockfile dependencies, Terraform/Kubernetes IaC misconfigurations, hardcoded secrets, and SBOM generation.
primary_category: quality-security
subcategory: appsec-scanning
tags:
  - open-source
  - cli-first
  - vulnerability-scanning
  - security
  - containers
  - iac
  - ci-cd
  - go
maintainer:
  name: Aqua Security
  type: company
  url: https://trivy.dev
external_ids:
  github_repo: aquasecurity/trivy
  context7_id: /aquasecurity/trivy
links:
  official_site: https://trivy.dev
  documentation: https://trivy.dev/latest/docs/
  repository: https://github.com/aquasecurity/trivy
  changelog: https://github.com/aquasecurity/trivy/releases
  pricing: null
  security_advisories: https://github.com/aquasecurity/trivy/security
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Fully open-source under Apache-2.0 with free daily vulnerability database updates.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Go
software_status:
  state: active
  replaced_by: null
  note: De facto CI/CD open-source container, lockfile, IaC, and CycloneDX/SPDX SBOM scanner.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 0.77.0
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-05-07"
fit:
  use_when:
    - statement: You want one fast single-binary CI scanner covering Docker images, npm/PyPI/Go/Cargo lockfiles, Kubernetes/Terraform misconfigs, and SBOM output.
      evidence_ids:
        - ev-001
    - statement: You need SARIF output uploaded directly to GitHub Code Scanning without commercial vendor lock-in.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need AST-level custom source-code bug/SAST rules (pair Trivy with Semgrep).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Scanner vulnerability DB downloads (~50 MB) must be cached in CI to avoid rate limits and keep runs under a few seconds.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:semgrep
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Trivy covers dependencies, containers, and IaC while Semgrep covers source-code SAST patterns.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:docker
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Scans local or registry OCI container images for OS and language CVEs.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Trivy runs as a GitHub Actions security-scanning step for images and repositories.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: Go
  openssf_scorecard: 6.4
  permissions_required:
    - filesystem_read
    - network_access
  trust_notes: Pin GitHub Actions trivy-action to full commit SHAs, cache the vulnerability DB, and use --ignore-unfixed carefully with documented expiration dates.
evidence:
  - id: ev-001
    claim: Trivy v0.77.0 is an Apache-2.0 security scanner covering container images, filesystem dependencies, IaC misconfigurations, secrets, and SBOMs.
    source_url: https://github.com/aquasecurity/trivy/releases
    source_tier: tier1_official_primary
    version_scope: 0.77.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official documentation for Trivy describes setup, features, and usage workflows.
    source_url: https://trivy.dev/latest/docs/
    source_tier: tier1_official_primary
    version_scope: 0.77.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for Trivy describes the product, its features, and intended use.
    source_url: https://trivy.dev
    source_tier: tier1_official_primary
    version_scope: 0.77.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for Trivy contains source code, README, and project documentation.
    source_url: https://github.com/aquasecurity/trivy
    source_tier: tier1_official_primary
    version_scope: 0.77.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:trivy: versions.tracked_majors (source: https://github.com/aquasecurity/trivy/releases).'
    source_url: https://github.com/aquasecurity/trivy/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Reachability analysis for transitive vulnerabilities requires additional tooling or commercial Aqua Enterprise tiers.
spec:
  interface: cli
  install_methods:
    - brew install trivy
    - docker pull aquasec/trivy
    - curl -sfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh
  primary_workflows:
    - container-cve-scan
    - lockfile-audit
    - iac-misconfig-scan
    - sbom-generation
  config_files:
    - trivy.yaml
    - .trivyignore.yaml
---

# Trivy

## Overview
Trivy is an Apache-2.0 single-binary vulnerability and misconfiguration scanner maintained by Aqua Security. It scans container images, Git repositories, lockfiles (`package-lock.json`, `uv.lock`, `Cargo.lock`, `go.sum`), Kubernetes manifests, Dockerfiles, Terraform modules, secrets, and generates CycloneDX or SPDX SBOMs.

## When to use
- Blocking CRITICAL and HIGH fixable CVEs in CI before pushing container images or shipping releases.
- Auditing Dockerfiles, Terraform, and Kubernetes YAML for privileged containers, public buckets, and missing resource limits.

## When to avoid
- Custom application logic SAST checks (combine Trivy with Semgrep).
- Deep git-commit-history secret forensics (Gitleaks specializes in fast full-history commit scans).

## Installation and setup
```bash
brew install trivy
trivy --version
```

## Configuration and usage
```bash
# Scan repository dependencies, misconfigurations, and secrets:
trivy fs --scanners vuln,misconfig,secret --severity HIGH,CRITICAL --exit-code 1 .

# Scan a built container image and emit CycloneDX SBOM:
trivy image --format cyclonedx --output sbom.json my-app:latest
```

## Limitations and trade-offs
- Reports all matching package CVEs regardless of whether the vulnerable function path is actually reachable in your application code.
- Base OS image noise (e.g., Debian/Ubuntu `will_not_fix` CVEs) is reduced by using `--ignore-unfixed` and minimal distroless/Alpine base images.

## Security and trust
- Document every `.trivyignore.yaml` exception with a justification and `expired_at` date so waived CVEs are re-reviewed.

## Version notes
- `v0.77.0` (verified 2026-12-01 via GitHub Releases on `aquasecurity/trivy`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 container/fs/IaC/SBOM scanner (`v0.77.0`) | GitHub Releases / Trivy docs | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Reachability analysis for transitive vulnerabilities requires additional tooling or commercial Aqua Enterprise tiers.
