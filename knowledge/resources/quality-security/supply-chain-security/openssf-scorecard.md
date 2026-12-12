---
schema_version: "2.0.0"
id: "tech:openssf-scorecard"
record_revision: 1
kind: "developer_tool"
name: "OpenSSF Scorecard"
aliases: ["scorecard", "ossf-scorecard"]
summary: "OpenSSF Scorecard analyses open-source repositories against security best-practice checks (branch protection, pinned deps, code review, fuzzing, and more) and emits scores for CI and public dashboards."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "evaluation", "code-review", "ci-cd", "cli-first"]
maintainer:
  name: "OpenSSF"
  type: "foundation"
  url: "https://openssf.org"
external_ids:
  github_repo: "ossf/scorecard"
links:
  official_site: "https://securityscorecards.dev"
  documentation: "https://ossf.github.io/scorecard/"
  repository: "https://github.com/ossf/scorecard"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/ossf/scorecard/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source analyser under the OpenSSF."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Checks query GitHub APIs; a GitHub token avoids anonymous rate limits."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.7.0"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A maintainer or consumer wants comparable best-practice scores for a public GitHub repository in CI or due-diligence reports."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need vulnerability scanning of your own code (use OSV-Scanner/Trivy) or private-repo analysis beyond GitHub API metadata."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standardised, comparable check scores from one CLI, at the cost of GitHub-API rate limits and heuristic best-practice checks."
      evidence_ids: ["ev-002"]
relationships: []
security:
  execution_model: "mixed"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "github_token"]
  trust_notes: "Queries repository metadata via the GitHub API; use a least-privilege read-only token in CI."
evidence:
  - id: "ev-001"
    claim: "OpenSSF Scorecard is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/ossf/scorecard/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains running Scorecard against repositories and interpreting its checks and scores."
    source_url: "https://ossf.github.io/scorecard/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms ossf/scorecard latest stable version 5.7.0 (accessed 2026-12-12)."
    source_url: https://github.com/ossf/scorecard/releases/tag/v5.7.0
    source_tier: tier2_registry_advisory
    version_scope: "5.7.0"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable Scorecard version was not pinned in this entry; check GitHub releases before pinning."
  - "Check set and scoring weights evolve between releases; historical scores are not strictly comparable across versions."
spec:
  interface: "cli"
  install_methods: ["homebrew", "docker", "go_install", "github_action"]
  primary_workflows: ["repository_security_scoring", "due_diligence_reporting", "ci_best_practice_checks"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# OpenSSF Scorecard

## Overview
OpenSSF Scorecard automatically checks public GitHub repositories for security best practices — for example branch protection, code review, pinned dependencies, dangerous workflows, fuzzing, and signed releases — and reports per-check scores plus an aggregate. It powers the public securityscorecards.dev dataset.

## When to use
- Due diligence on upstream dependencies before adoption, with a reproducible JSON report.
- Maintainers running Scorecard in CI (GitHub Action) and tracking best-practice regressions.

## When to avoid
- Finding vulnerabilities in your own application code; Scorecard scores practices, it is not a CVE/SAST scanner.
- Private repositories or hosts other than GitHub without checking current support.

## Installation and setup
Install Scorecard via Homebrew, Docker, or Go:

```bash
brew install scorecard
scorecard --version
# Docker alternative: docker pull ghcr.io/ossf/scorecard:stable
```

## Configuration and usage
Analyse a repository (a token prevents anonymous API rate limits):

```
export GITHUB_TOKEN=...
scorecard --repo=github.com/ossf/scorecard --format=json --out=scorecard.json
```

```bash
scorecard --repo=<owner>/<repo> --show-details
```

## Limitations and trade-offs
- Many checks are heuristics over GitHub metadata; a high score is not a security audit.
- Anonymous GitHub API limits make unauthenticated runs flaky at scale; always supply a token.

## Security and trust
- Use a read-only, least-privilege GitHub token scoped for public-repo reads in CI.
- Treat low scores as review prompts, not automatic rejection criteria, and document exceptions.

## Version notes
- Not pinned here; pin a Scorecard version in CI because check definitions change between releases.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenSSF Scorecard is released on GitHub under the Apache-2.0 license. | https://github.com/ossf/scorecard/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation explains running Scorecard against repositories and interpreting its checks and scores. | https://ossf.github.io/scorecard/ | 2026-12-11 |

**Unknowns:** Exact latest stable Scorecard version was not pinned in this entry; check GitHub releases before pinning. Check set and scoring weights evolve between releases; historical scores are not strictly comparable across versions.
