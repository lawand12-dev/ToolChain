---
schema_version: "2.0.0"
id: "tech:sonarcloud"
record_revision: 2
kind: "cloud_service"
name: "SonarCloud"
aliases: ["sonarcloud-sast", "sonarqube-cloud"]
summary: "SonarCloud is SonarSource's hosted static-analysis service that scans repositories for bugs, vulnerabilities, security hotspots, and code smells with quality gates in CI."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["managed-saas", "security", "sast", "code-review", "ci-cd"]
maintainer: {"name": "SonarSource", "type": "company", "url": "https://www.sonarsource.com"}
links:
  official_site: "https://www.sonarsource.com/products/sonarcloud/"
  documentation: "https://docs.sonarsource.com/sonarcloud"
  repository: null
  changelog: null
  pricing: "https://sonarcloud.io/pricing"
  security_advisories: null
license: {"spdx": "Proprietary", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": "Free for public open-source projects with paid plans for private code; exact limits are SonarSource's and not pinned here.", "status": "unknown", "evidence_ids": ["ev-001", "ev-002"], "tiers": [{name: "Free", price_usd_month: 0, summary: "$0: free tier for private projects up to 50k LOC (no card, no expiry); public OSI-licensed OSS repos free forever; SonarQube for IDE always free"}, {name: "Team", price_usd_month: 34, summary: "$34/month starting price, monthly invoiced (upfront max private LOC; $34 covers up to 100k LOC, higher increments cost more): under 50 developers, 35+ languages, EU/US region, 14-day trial"}, {name: "Enterprise", price_usd_month: null, summary: "Contact sales, tailored annual pricing: over 50 developers, whole platform incl. 45+ languages, SSO/SCIM, portfolios, OWASP/MISRA reporting, zero retention/BYOK with LLMs; no fixed price shown"}]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted counterpart of SonarQube Server: CI scanners analyse the repo and report issues, hotspots, duplication, and coverage to quality gates in SonarCloud."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Teams (especially public/open-source projects) wanting hosted quality gates and trend dashboards without operating a SonarQube server."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Codebases whose source cannot leave the network and cannot use a self-hosted SonarQube Server instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-opernations analysis with gates and history, at the cost of sending source-derived data to a SaaS and plan-based limits."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:sonarqube", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare hosted SonarCloud with self-hosted SonarQube Server for the same analysis and quality-gate model.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:semgrep", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare SonarCloud's platform analysis/gates with Semgrep's lightweight local pattern SAST.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:codeql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CodeQL performs deep semantic code analysis while SonarCloud combines SAST, quality gates, and hosted reporting."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "ci_token", "repo_access"]
  trust_notes: "Source and analysis data are sent to the hosted SonarCloud service; protect organisation tokens, scope CI secrets per project, and self-host SonarQube where source must not leave your network."
evidence:
  - {"id": "ev-001", "claim": "SonarCloud is SonarSource's hosted static-analysis service; no SPDX licence is pinned here.", "source_url": "https://www.sonarsource.com/products/sonarcloud/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official SonarCloud documentation describes analysis, quality gates, and CI scanner integration.", "source_url": "https://docs.sonarsource.com/sonarcloud", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official SonarCloud pricing page describes the hosted SonarQube Cloud plans and pricing tiers."
    source_url: "https://sonarcloud.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://www.sonarsource.com/products/sonarqube/cloud/whats-new/). SonarQube Cloud What''s New page: ''Discover the latest features released in SonarQube Clou…'
    source_url: https://www.sonarsource.com/products/sonarqube/cloud/whats-new/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact current pricing, free-plan limits, and lined-code allowances were not pinned here; confirm with SonarSource."
  - "Supported languages, rules, and branch/plan features vary by plan; verify before relying on gate coverage."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["token", "oauth"]
---

# SonarCloud

## Overview
SonarCloud (now SonarQube Cloud) is SonarSource's hosted code-quality service. A scanner job in CI analyses the repository and uploads results; SonarCloud stores issues (bugs, vulnerabilities, security hotspots, code smells), duplication and coverage measures, and evaluates quality gates that can fail pull requests and pipelines, with history across branches.

## When to use
- Teams (especially public/open-source projects) wanting hosted quality gates and trend dashboards without operating a SonarQube server.
- Public/open-source projects and teams wanting Sonar-style gates and dashboards without running a server and database.

## When to avoid
- Codebases whose source cannot leave the network and cannot use a self-hosted SonarQube Server instead.
- Repositories that cannot send source to a SaaS analyser, or organisations that need the server-side editions/rules only available self-hosted.

## Installation and setup
No server to install: create a SonarCloud organisation, bind repositories, and run the scanner from CI:

```bash
# CI pattern with sonar-scanner (token from CI secrets, host per docs)
sonar-scanner \
  -Dsonar.projectKey=my-org_my-app \
  -Dsonar.organization=my-org \
  -Dsonar.sources=. \
  -Dsonar.host.url=https://sonarcloud.io \
  -Dsonar.token=$SONAR_TOKEN
```

Use the official CI integration (GitHub Actions/GitLab/CI scanner setup in the docs) where possible and store the token only in CI secrets.

## Configuration and usage
Define the gate in SonarCloud/web configuration and keep scanner settings in the repo:

```text
# sonar-project.properties essentials (per pinned docs)
sonar.projectKey=my-org_my-app
sonar.sources=src
sonar.exclusions=**/__generated__/**
```

Start with the built-in quality profile/gate on new code only, then ratchet; noisy legacy rules pushed to every branch teach teams to ignore the gate.

## Limitations and trade-offs
- Zero-opernations analysis with gates and history, at the cost of sending source-derived data to a SaaS and plan-based limits.
- Plan limits (private-repo lines, branches, retention) gate serious use; hosted analysis also adds a network dependency to every pipeline.

## Security and trust
- Source and analysis data are sent to the hosted SonarCloud service; protect organisation tokens, scope CI secrets per project, and self-host SonarQube where source must not leave your network.
- Scanners send source-derived analysis to SonarCloud; restrict tokens per project, review third-party GitHub App permissions, and export gate config for auditability.

## Version notes
- SonarCloud rules, languages, and platform features update continuously without a self-hosted version to pin; track rule/profile changes via release notes and re-baseline the gate.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SonarCloud is SonarSource's hosted static-analysis service; no SPDX licence is pinned here. | https://www.sonarsource.com/products/sonarcloud/ | 2026-12-11 |
| `ev-002` | Official SonarCloud documentation describes analysis, quality gates, and CI scanner integration. | https://docs.sonarsource.com/sonarcloud | 2026-12-11 |

**Unknowns:** Exact current pricing, free-plan limits, and lined-code allowances were not pinned here; confirm with SonarSource. Supported languages, rules, and branch/plan features vary by plan; verify before relying on gate coverage.
