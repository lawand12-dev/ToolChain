---
schema_version: "2.0.0"
id: "tech:hadolint"
record_revision: 2
kind: "developer_tool"
name: "hadolint"
aliases: ["hadolint-docker"]
summary: "Dockerfile linter that parses Dockerfiles for best-practice violations and common errors such as unpinned base images, curl pipelines, and excessive privileges."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "gpl", "linting", "containers", "security", "cli-first", "local-first"]
maintainer:
  name: "Hadolint Contributors"
  type: "community"
  url: "https://hadolint.io"
external_ids:
  github_repo: "hadolint/hadolint"
links:
  official_site: "https://hadolint.io"
  documentation: "https://hadolint.github.io/hadolint/"
  repository: "https://github.com/hadolint/hadolint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/hadolint/hadolint/security/advisories"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-only open-source Dockerfile linter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Haskell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Often run in CI/pre-commit; rules are configurable and suppressible per line with justification."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.16.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2016-04-03"
    - major: '2'
      status: current
      released_at: "2021-03-24"
fit:
  use_when:
    - statement: "Repositories with Dockerfiles want pinned bases, hygienic RUN layers, and non-root user guidance enforced in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need runtime/container-image vulnerability scanning (use Trivy) or Kubernetes manifest linting."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, focused Dockerfile guidance, but it cannot see built-image contents, CVEs, or how the image is actually deployed."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hadolint lints Dockerfile best practice while Trivy scans built images and IaC configurations."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hadolint lints Dockerfiles that describe Docker image builds."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hadolint runs as a lint step in GitHub Actions pipelines for repositories with Dockerfiles."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Statically parses Dockerfiles without building images; safe to run on untrusted repositories."
evidence:
  - id: "ev-001"
    claim: "hadolint is released on GitHub under the GPL-3.0 license."
    source_url: "https://github.com/hadolint/hadolint/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation lists hadolint rules, configuration, and command-line usage for Dockerfiles."
    source_url: "https://github.com/hadolint/hadolint#rules"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official hadolint/hadolint release v2.16.1 confirms latest stable version 2.16.1."
    source_url: https://github.com/hadolint/hadolint/releases/tag/v2.16.1
    source_tier: tier1_official_primary
    version_scope: "2.16.1"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Official hadolint/hadolint releases page publishes the 2.x release history used for tracked majors.'
    source_url: https://github.com/hadolint/hadolint/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable hadolint version was not pinned in this entry; check GitHub releases before pinning."
  - "Rule IDs and severities can change between releases; pin the CI version for stable diagnostics."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "binary_release", "docker"]
  primary_workflows: ["dockerfile_linting", "ci_lint_gate"]
  config_files: [".hadolint.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# hadolint

## Overview
hadolint is a Dockerfile linter that parses `Dockerfile`/`Containerfile` syntax and reports best-practice violations (rule DLxxxx) and parser errors — covering unpinned images, unsafe download pipelines, redundant layers, and running as root.

## When to use
- CI gates on every Dockerfile change to enforce pinned bases, layer hygiene, and non-root users.
- Reviewing legacy Dockerfiles for well-known mistakes before a hardening pass.

## When to avoid
- Scanning built container images for CVEs (use Trivy) or auditing Kubernetes manifests.
- Expectations of automatic fixes; hadolint reports rules, remediation is manual.

## Installation and setup
Install hadolint with your package manager:

```bash
brew install hadolint
hadolint --version
# Debian/Ubuntu alternative: sudo apt-get install hadolint
```

## Configuration and usage
Lint a Dockerfile, with project config in `.hadolint.yaml`:

```
hadolint Dockerfile
# CI failure threshold example:
hadolint --failure-threshold error Dockerfile
```

```bash
hadolint Dockerfile
```

## Limitations and trade-offs
- Static Dockerfile analysis cannot detect vulnerabilities present in the built image's packages.
- Some warnings (for example DL3008 pinning apt versions) conflict with ephemeral build strategies and need waivers.

## Security and trust
- hadolint never builds or runs the Dockerfile, so it is safe against untrusted repositories.
- Inline ignores should carry a comment explaining why the rule is waived.

## Version notes
- Not pinned here; pin hadolint in CI Docker images/actions so rule changes arrive deliberately.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | hadolint is released on GitHub under the GPL-3.0 license. | https://github.com/hadolint/hadolint/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation lists hadolint rules, configuration, and command-line usage for Dockerfiles. | https://github.com/hadolint/hadolint#rules | 2026-12-11 |

**Unknowns:** Exact latest stable hadolint version was not pinned in this entry; check GitHub releases before pinning. Rule IDs and severities can change between releases; pin the CI version for stable diagnostics.
