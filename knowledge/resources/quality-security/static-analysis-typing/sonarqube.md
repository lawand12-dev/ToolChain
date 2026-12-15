---
schema_version: "2.0.0"
id: "tech:sonarqube"
record_revision: 2
kind: "cloud_service"
name: "SonarQube"
aliases: ["sonarqube-server", "sonar"]
summary: "Code quality platform (self-hosted SonarQube Server and hosted SonarCloud) that runs static analysis for bugs, vulnerabilities, security hotspots, and code smells with quality gates in CI."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["source-available", "self-hosted", "managed-saas", "security", "sast", "code-review", "ci-cd"]
maintainer:
  name: "SonarSource"
  type: "company"
  url: "https://www.sonarsource.com"
external_ids:
  github_repo: "SonarSource/sonarqube"
links:
  official_site: "https://www.sonarsource.com/products/sonarqube/"
  documentation: "https://docs.sonarsource.com/sonarqube-server"
  repository: "https://github.com/SonarSource/sonarqube"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "LGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Community edition is freely available; fuller editions and hosted SonarCloud are commercial. Exact terms vary by edition."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Team
      price_usd_month: 34
      summary: Starts at $34 monthly; paid upfront for analysis of up to 100k LOC, for teams under 50 developers. Includes SonarQube Team and Advanced Security during the trial.
    - name: Gitar AI Code Review, Core Plan
      price_usd_month: 20
      summary: $20 per user per month, billed annually; unlimited public and private repositories.
    - name: Enterprise
      price_usd_month: null
      summary: For teams over 50 developers; contact sales for pricing. Includes SonarQube Enterprise and other offerings, with some requiring additional subscriptions.
    - name: OSS maintainers
      price_usd_month: 0
      summary: Free forever for public, OSI-licensed repositories; includes SonarQube for OSS and Gitar AI Code Review for OSS.
    - name: Developers
      price_usd_month: 0
      summary: Free forever; SonarQube Team Plan for private projects up to 50k LOC, with no card or expiry.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java", "Python", "JavaScript", "TypeScript", "Go", "C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Analysis runs via scanners in CI; the server stores issues, metrics, and quality-gate results."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.12.0.136340"
  lts: null
  tracked_majors:
    - major: '7'
      status: eol
      released_at: '2021-03-30'
    - major: '8'
      status: eol
      released_at: '2020-04-29'
      snapshot_path: "knowledge/versions/tech-sonarqube/8.md"
      migration_url: "https://api.github.com/repos/SonarSource/sonarqube/releases?per_page=100&page=1"
    - major: '9'
      status: unknown
      released_at: '2021-07-05'
    - major: '10'
      status: unknown
      released_at: '2023-04-04'
    - major: '24'
      status: unknown
      released_at: '2024-12-02'
    - major: '25'
      status: unknown
      released_at: '2025-01-07'
    - major: '26'
      status: current
      released_at: '2026-01-06'
fit:
  use_when:
    - statement: "An organisation wants centralised quality gates, security hotspot review, and historical trend reporting across many repositories."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "A single small repo needing only lightweight pattern rules, or an environment where source cannot be sent to a hosted analyser."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich dashboards, gates, and multi-language analysis, at the cost of operating (or paying for) a server and scanner-project configuration per repo."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:semgrep"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare SonarQube's platform quality gates with Semgrep's lightweight pattern SAST."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Run SonarQube analysis in GitHub Actions using the documented CI integration setup."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:jenkins"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Add SonarQube analysis to a Jenkins job using the documented Jenkins integration."
    status: "conditional"
    evidence_ids: ["ev-008"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "ci_token"]
  trust_notes: "Source code is sent to the SonarQube server for analysis; self-host for code that cannot leave your network."
evidence:
  - id: "ev-001"
    claim: "SonarQube Server editions including the Community Build are distributed by SonarSource; edition licensing differs."
    source_url: "https://github.com/SonarSource/sonarqube"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SonarQube Server documentation describes analysis, quality gates, and administering a self-hosted instance."
    source_url: "https://docs.sonarsource.com/sonarqube-server"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official SonarSource/sonarqube release 26.12.0.136340 corresponds to recorded latest stable version 26.12.0.136340."
    source_url: "https://github.com/SonarSource/sonarqube/releases/tag/26.12.0.136340"
    source_tier: "tier1_official_primary"
    version_scope: "26.12.0.136340"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official SonarSource/sonarqube releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/SonarSource/sonarqube/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:sonarqube: pricing.tiers (source: https://www.sonarsource.com/plans-and-pricing/).'
    source_url: https://www.sonarsource.com/plans-and-pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official SonarSource/sonarqube releases page lists versioned releases with publication dates."
    source_url: "https://github.com/SonarSource/sonarqube/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SonarQube Server documentation provides a dedicated GitHub Actions page under CI tools integration for analyzing source code."
    source_url: "https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/ci-integration/github-actions"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official SonarQube Server documentation provides a Jenkins integration page covering key features, setting up Jenkins, and adding analysis to a Jenkins job."
    source_url: "https://docs.sonarsource.com/sonarqube-server/analyzing-source-code/ci-integration/jenkins-integration"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SPDX/license for the SonarQube edition you deploy was not pinned here; Community and commercial editions differ, so confirm terms before production use."
  - "Exact latest stable SonarQube version and official Docker image tag were not pinned in this entry; check SonarSource download/Docker Hub pages."
  - "Exact hosted/free-tier limits for current SonarCloudoffering were not verified here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["rest"]
  auth_methods: ["token", "saml", "oauth"]
---

# SonarQube

## Overview
SonarQube is a code-quality platform offered as self-hosted SonarQube Server (including a Community Build) and hosted SonarCloud. CI scanners analyse source and report bugs, vulnerabilities, security hotspots, duplicates, and coverage into quality gates that can fail pipelines.

## When to use
- Organisations standardising quality gates and security-hotspot review across many repositories.
- Teams needing historical metric trends (duplication, coverage, maintainability) beyond a single lint run.

## When to avoid
- Single-repo projects that only need fast local pattern scanning with minimal operations.
- Codebases whose source must never leave the network and that cannot self-host the server.

## Installation and setup
Self-host via the official Docker image or server installer, checking the current tag in the docs first:

```bash
docker pull sonarqube:community
# Tag names change between releases; confirm the current tag in:
# https://docs.sonarsource.com/sonarqube-server
```

## Configuration and usage
Analyse a project from CI with sonar-scanner against your server:

```
sonar-scanner -Dsonar.projectKey=my-app -Dsonar.sources=. -Dsonar.host.url=https://sonar.example.com -Dsonar.token=$SONAR_TOKEN
```

```bash
sonar-scanner -Dsonar.projectKey=my-app -Dsonar.sources=.
```

## Limitations and trade-offs
- Operating the server (database, upgrades, backups) is real platform work if self-hosted.
- Edition differences gate some rules/languages/branches; budget and edition choice affect findings.

## Security and trust
- Scanners send source-derived analysis data to the server; self-host when source cannot leave your perimeter.
- Protect analysis tokens per project/CI job and rotate them like other CI secrets.

## Version notes
- Not pinned here; SonarQube ships frequent releases with new rules, so check upgrade notes before updating a server.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SonarQube Server editions including the Community Build are distributed by SonarSource; edition licensing differs. | https://github.com/SonarSource/sonarqube | 2026-12-11 |
| `ev-002` | Official SonarQube Server documentation describes analysis, quality gates, and administering a self-hosted instance. | https://docs.sonarsource.com/sonarqube-server | 2026-12-11 |

**Unknowns:** Exact SPDX/license for the SonarQube edition you deploy was not pinned here; Community and commercial editions differ, so confirm terms before production use. Exact latest stable SonarQube version and official Docker image tag were not pinned in this entry; check SonarSource download/Docker Hub pages. Exact hosted/free-tier limits for current SonarCloudoffering were not verified here.
