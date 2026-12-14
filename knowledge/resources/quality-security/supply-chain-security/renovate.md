---
schema_version: "2.0.0"
id: "tech:renovate"
record_revision: 1
kind: "developer_tool"
name: "Renovate"
aliases: ["renovatebot"]
summary: "Renovate is an open-source dependency-update automation tool (CLI/app) that opens pull requests keeping dependencies, containers, and IaC current across many ecosystems."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "git", "ci-cd", "workflows", "self-hosted"]
maintainer:
  name: "Mend.io"
  type: "company"
  url: "https://www.mend.io"
external_ids:
  github_repo: "renovatebot/renovate"
links:
  official_site: "https://www.mend.io/renovate/"
  documentation: "https://docs.renovatebot.com/"
  repository: "https://github.com/renovatebot/renovate"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/renovatebot/renovate/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source tool; hosted Mend Renovate offering is separate/commercial."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-host via CLI/Docker/GitHub App; renovate.json configures managers, schedules, grouping, automerge."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "45.30.3"
  lts: null
  tracked_majors:
    - major: '44'
      status: eol
      released_at: '2026-11-01'
      eol_at: '2026-11-26'
    - major: '45'
      status: current
      released_at: '2026-11-26'
fit:
  use_when:
    - statement: "A team on any Git forge (or air-gapped constraints) wants configurable dependency/container/IaC update PRs they operate themselves."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "GitHub-only teams preferring zero-ops hosted Dependabot with no bot operations burden."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep configurability and self-hosting across forges/ecosystems, balanced against operating/token management for the bot."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:dependabot"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare self-hostable Renovate with hosted GitHub Dependabot."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:socket"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Renovate update automation with Socket CLI supply-chain scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["repo_access", "outbound_network", "pull_request_write", "api_token"]
  trust_notes: "Renovate needs forge/registry tokens to open PRs; scope them minimally, review automerge rules, and treat Renovate config as sensitive automation code."
evidence:
  - id: "ev-001"
    claim: "Renovate is released on GitHub under the MIT license."
    source_url: "https://github.com/renovatebot/renovate"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Renovate documentation describes self-hosting, managers, renovate.json configuration, and pull-request workflows."
    source_url: "https://docs.renovatebot.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms renovatebot/renovate latest stable version 45.30.3 (accessed 2026-12-12)."
    source_url: https://github.com/renovatebot/renovate/releases/tag/45.30.3
    source_tier: tier2_registry_advisory
    version_scope: "45.30.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:renovate: versions.tracked_majors (source: https://github.com/renovatebot/renovate/releases).'
    source_url: https://github.com/renovatebot/renovate/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/renovate/releases/44). endoflife.date product ''renovate'' (https://endoflife.date/api/v1/products/renovate), latest cycle ''45'', observ…'
    source_url: https://endoflife.date/api/v1/products/renovate/releases/44
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Renovate version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Hosted Mend Renovate terms differ from the open-source self-hosted tool; confirm separately."
spec:
  interface: "cli"
  install_methods: ["npm_global", "docker", "npx"]
  primary_workflows: ["dependency_updates", "pull_requests", "automerge", "scheduling"]
  config_files: ["renovate.json", "renovate.json5", ".github/renovate.json"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Renovate

## Overview
Renovate is an open-source tool that automates dependency updates. It detects dependencies across many managers (npm, PyPI, Maven, Docker, GitHub Actions, Terraform, and more), checks registries for newer versions, and opens configurable pull requests with grouping, scheduling, changelogs, and optional automerge after checks pass.

## When to use
- Self-hosted update automation on GitHub/GitLab/Bitbucket/Azure DevOps or local forges.
- Monorepos needing fine-grained grouping, pinning, and automerge policies per manager.

## When to avoid
- Teams unwilling to operate bot tokens/hosting when hosted Dependabot suffices.
- Air-gapped registries without a Renovate-accessible mirror/proxy setup.

## Installation and setup
Run Renovate via npx/Docker or as a hosted app:

```bash
npx renovate --version
# Self-hosted app: renovatebot/github-action or Docker image renovate/renovate
```

## Configuration and usage
Configure managers and automerge policy in renovate.json:

```
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:recommended"],
  "automerge": true,
  "packageRules": [{ "matchUpdateTypes": ["minor", "patch"], "automerge": true }]
}
```

Require status checks before automerge and dashboard approval for majors.

## Limitations and trade-offs
- Operating the bot (tokens, onboarding, rate limits) is ongoing platform work.
- Very large monorepos need onboarding/grouping care to avoid PR floods.

## Security and trust
- Scope Renovate tokens to required repos/orgs and rotate them; PR-write tokens are powerful.
- Review renovate.json changes in PRs like Terraform/code changes.

## Version notes
- Renovate releases frequently; pin the action/image digest and review manager/config breaking changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Renovate is released on GitHub under the MIT license. | https://github.com/renovatebot/renovate | 2026-12-11 |
| `ev-002` | Official Renovate documentation describes self-hosting, managers, renovate.json configuration, and pull-request workflows. | https://docs.renovatebot.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Renovate version was not pinned in this entry; check npm/GitHub releases before pinning. Hosted Mend Renovate terms differ from the open-source self-hosted tool; confirm separately.
