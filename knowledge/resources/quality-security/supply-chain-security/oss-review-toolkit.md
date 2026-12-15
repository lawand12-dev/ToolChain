---
schema_version: "2.0.0"
id: "tech:oss-review-toolkit"
record_revision: 2
kind: "developer_tool"
name: "OSS Review Toolkit"
aliases: ["oss-review-toolkit-ort"]
summary: "OSS Review Toolkit (ORT) scans codebases for declared licences, copyrights, dependencies, and vulnerabilities, generating compliance reports and SBOMs for release pipelines."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "cli-first", "ci-cd", "local-first", "code-review"]
maintainer:
  name: "OSS Review Toolkit contributors"
  type: "community"
  url: "https://oss-review-toolkit.org"
external_ids:
  github_repo: "oss-review-toolkit/ort"
links:
  official_site: "https://oss-review-toolkit.org"
  documentation: "https://oss-review-toolkit.org/docs/"
  repository: "https://github.com/oss-review-toolkit/ort"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/oss-review-toolkit/ort/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source compliance/SBOM toolkit."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Kotlin", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pipeline analysers (download/analyse/scan/advisor/report) over a project directory; outputs include notices, evaluations, and CycloneDX/SPDX SBOM reports."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "101.0.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2023-09-16'
    - major: '2'
      status: eol
      released_at: '2023-09-28'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/2.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2023-10-05'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/3.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2023-10-12'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/4.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2023-10-19'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/5.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2023-11-02'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/6.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2023-11-16'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/7.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '8'
      status: eol
      released_at: '2023-11-30'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/8.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '9'
      status: eol
      released_at: '2023-12-07'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/9.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '10'
      status: eol
      released_at: '2023-12-14'
      snapshot_path: "knowledge/versions/tech-oss-review-toolkit/10.md"
      migration_url: "https://api.github.com/repos/oss-review-toolkit/ort/releases?per_page=100&page=1"
    - major: '11'
      status: unknown
      released_at: '2023-12-21'
    - major: '12'
      status: unknown
      released_at: '2024-01-11'
    - major: '13'
      status: unknown
      released_at: '2024-01-18'
    - major: '14'
      status: unknown
      released_at: '2024-01-25'
    - major: '15'
      status: unknown
      released_at: '2024-02-01'
    - major: '16'
      status: unknown
      released_at: '2024-02-22'
    - major: '17'
      status: unknown
      released_at: '2024-02-29'
    - major: '18'
      status: unknown
      released_at: '2024-03-14'
    - major: '19'
      status: unknown
      released_at: '2024-03-19'
    - major: '20'
      status: unknown
      released_at: '2024-03-28'
    - major: '21'
      status: unknown
      released_at: '2024-04-11'
    - major: '22'
      status: unknown
      released_at: '2024-04-18'
    - major: '23'
      status: unknown
      released_at: '2024-06-13'
    - major: '24'
      status: unknown
      released_at: '2024-06-20'
    - major: '25'
      status: unknown
      released_at: '2024-06-27'
    - major: '26'
      status: unknown
      released_at: '2024-07-11'
    - major: '27'
      status: unknown
      released_at: '2024-07-18'
    - major: '28'
      status: unknown
      released_at: '2024-08-15'
    - major: '29'
      status: unknown
      released_at: '2024-08-20'
    - major: '30'
      status: unknown
      released_at: '2024-08-29'
    - major: '31'
      status: unknown
      released_at: '2024-09-05'
    - major: '32'
      status: unknown
      released_at: '2024-09-12'
    - major: '33'
      status: unknown
      released_at: '2024-09-19'
    - major: '34'
      status: unknown
      released_at: '2024-10-03'
    - major: '35'
      status: unknown
      released_at: '2024-10-10'
    - major: '36'
      status: unknown
      released_at: '2024-10-17'
    - major: '37'
      status: unknown
      released_at: '2024-10-24'
    - major: '38'
      status: unknown
      released_at: '2024-10-31'
    - major: '39'
      status: unknown
      released_at: '2024-11-07'
    - major: '40'
      status: unknown
      released_at: '2024-11-14'
    - major: '41'
      status: unknown
      released_at: '2024-11-21'
    - major: '42'
      status: unknown
      released_at: '2024-11-28'
    - major: '43'
      status: unknown
      released_at: '2024-12-10'
    - major: '44'
      status: unknown
      released_at: '2024-12-19'
    - major: '45'
      status: unknown
      released_at: '2025-01-08'
    - major: '46'
      status: unknown
      released_at: '2025-01-16'
    - major: '47'
      status: unknown
      released_at: '2025-01-23'
    - major: '48'
      status: unknown
      released_at: '2025-01-27'
    - major: '49'
      status: unknown
      released_at: '2025-01-30'
    - major: '50'
      status: unknown
      released_at: '2025-02-06'
    - major: '51'
      status: unknown
      released_at: '2025-02-10'
    - major: '52'
      status: unknown
      released_at: '2025-02-20'
    - major: '53'
      status: unknown
      released_at: '2025-03-06'
    - major: '54'
      status: unknown
      released_at: '2025-03-13'
    - major: '55'
      status: unknown
      released_at: '2025-03-20'
    - major: '56'
      status: unknown
      released_at: '2025-04-15'
    - major: '57'
      status: unknown
      released_at: '2025-04-24'
    - major: '58'
      status: unknown
      released_at: '2025-05-08'
    - major: '59'
      status: unknown
      released_at: '2025-05-12'
    - major: '60'
      status: unknown
      released_at: '2025-06-05'
    - major: '61'
      status: unknown
      released_at: '2025-06-12'
    - major: '62'
      status: unknown
      released_at: '2025-07-03'
    - major: '63'
      status: unknown
      released_at: '2025-07-17'
    - major: '64'
      status: unknown
      released_at: '2025-07-24'
    - major: '65'
      status: unknown
      released_at: '2025-07-31'
    - major: '66'
      status: unknown
      released_at: '2025-08-05'
    - major: '67'
      status: unknown
      released_at: '2025-09-04'
    - major: '68'
      status: unknown
      released_at: '2025-09-10'
    - major: '69'
      status: unknown
      released_at: '2025-09-25'
    - major: '70'
      status: unknown
      released_at: '2025-10-07'
    - major: '71'
      status: unknown
      released_at: '2025-10-27'
    - major: '72'
      status: unknown
      released_at: '2025-11-21'
    - major: '73'
      status: unknown
      released_at: '2025-12-11'
    - major: '74'
      status: unknown
      released_at: '2025-12-18'
    - major: '75'
      status: unknown
      released_at: '2026-01-08'
    - major: '76'
      status: unknown
      released_at: '2026-01-15'
    - major: '77'
      status: unknown
      released_at: '2026-01-22'
    - major: '78'
      status: unknown
      released_at: '2026-01-29'
    - major: '79'
      status: unknown
      released_at: '2026-02-12'
    - major: '80'
      status: unknown
      released_at: '2026-02-26'
    - major: '81'
      status: unknown
      released_at: '2026-03-05'
    - major: '82'
      status: unknown
      released_at: '2026-03-09'
    - major: '83'
      status: unknown
      released_at: '2026-03-26'
    - major: '84'
      status: unknown
      released_at: '2026-04-16'
    - major: '85'
      status: unknown
      released_at: '2026-04-30'
    - major: '86'
      status: unknown
      released_at: '2026-05-10'
    - major: '87'
      status: unknown
      released_at: '2026-05-14'
    - major: '88'
      status: unknown
      released_at: '2026-06-04'
    - major: '89'
      status: unknown
      released_at: '2026-06-11'
    - major: '90'
      status: unknown
      released_at: '2026-07-02'
    - major: '91'
      status: unknown
      released_at: '2026-07-06'
    - major: '92'
      status: unknown
      released_at: '2026-07-31'
    - major: '93'
      status: unknown
      released_at: '2026-09-10'
    - major: '94'
      status: unknown
      released_at: '2026-09-17'
    - major: '95'
      status: unknown
      released_at: '2026-10-01'
    - major: '96'
      status: unknown
      released_at: '2026-10-08'
    - major: '97'
      status: unknown
      released_at: '2026-10-15'
    - major: '98'
      status: unknown
      released_at: '2026-11-05'
    - major: '99'
      status: unknown
      released_at: '2026-11-12'
    - major: '100'
      status: unknown
      released_at: '2026-12-03'
    - major: '101'
      status: current
      released_at: '2026-12-10'
fit:
  use_when:
    - statement: "A release process needs licence-copyright inventory, dependency analysis, vulnerability advisories, and policy evaluations in one report pipeline."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "A single quick image CVE scan, where Grype/Trivy are lighter, or runtime DAST/source SAST questions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "End-to-end compliance reporting with curations/resolutions, balanced against JVM-heavy setup and rule/curation maintenance."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:syft"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ORT full compliance pipeline with Syft SBOM generation plus a separate scanner."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ORT licence/vulnerability evaluation with Trivy container/filesystem scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "resource:spdx-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ORT generates SPDX SBOM output in the SPDX specification format."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network"]
  trust_notes: "ORT analyses local source and downloads package/advisory metadata; pin versions/curations and scan only trusted code in CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "OSS Review Toolkit is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/oss-review-toolkit/ort"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ORT documentation describes analyser/scanner/advisor/report stages, licence/copyright findings, and SBOM/report outputs."
    source_url: "https://oss-review-toolkit.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official oss-review-toolkit/ort release 101.0.0 confirms latest stable version 101.0.0."
    source_url: "https://github.com/oss-review-toolkit/ort/releases/tag/101.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "101.0.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official oss-review-toolkit/ort releases page publishes the ORT release history."
    source_url: "https://github.com/oss-review-toolkit/ort/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official oss-review-toolkit/ort releases page lists versioned ORT releases."
    source_url: "https://github.com/oss-review-toolkit/ort/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ORT repository README states ORT can generate CycloneDX and SPDX SBOMs for a software project."
    source_url: "https://raw.githubusercontent.com/oss-review-toolkit/ort/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable ORT version was not pinned in this entry; check GitHub releases before pinning."
  - "Analyser/package-manager support and advisor services vary by release; verify per ecosystem."
spec:
  interface: "cli"
  install_methods: ["binary_release", "docker"]
  primary_workflows: ["license_compliance", "sbom_generation", "vulnerability_scanning", "policy_evaluation"]
  config_files: ["ort.conf", ".ort.yml (curations/resolutions)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# OSS Review Toolkit

## Overview
OSS Review Toolkit (ORT) is a toolkit for auditing third-party code in a project. Its stages download/analyse package managers and dependencies, scan for declared licences and copyrights, advise on vulnerabilities, evaluate policy rules, and report (notices documents, evaluation reports, and CycloneDX/SPDX SBOMs) — with curation/resolution files to correct upstream metadata errors transparently.

## When to use
- Open-source compliance reviews and release gates needing licence inventories plus vulnerability context.
- Organisations generating reviewable SBOMs with documented curations instead of ad-hoc scripts.

## When to avoid
- Lightweight single-purpose CVE scans where Grype/Trivy/Syft pipelines are simpler.
- Runtime/application security testing; ORT audits supplied packages and source, not live behaviour.

## Installation and setup
Run a pinned ORT release (binary or Docker) against a checked-out project:

```bash
ort --version
ort analyse -i ./project -o ./ort-output
ort scan -i ./ort-output/analyse/result.json -o ./ort-output
```

Pin the ORT version and keep the full output directory as audit evidence.

## Configuration and usage
End-to-end pipeline for a repository checkout:

```bash
ort analyse -i . -o out
ort scan -i out/analyse/result.json -o out
ort advisor -i out/scan/result.json -o out
ort report -i out/advisor/result.json -o out -f CycloneDxSBOM,WebApp
```

Check ORT's documented stage options for your pinned release; store curations/resolutions in version control and review them like code.

## Limitations and trade-offs
- JVM tooling plus multi-stage artefacts is heavier than single-binary scanners; CI caching matters.
- Licence/copyright conclusions still need legal-review judgement for non-standard cases.

## Security and trust
- ORT downloads dependencies/metadata during analysis; run untrusted repos in isolated CI with pinned tooling.
- Scan outputs enumerate licences and packages; handle reports as internal compliance records.

## Version notes
- ORT releases change analysers, report formats, and config keys; pin binary plus curations together.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OSS Review Toolkit is released on GitHub under the Apache-2.0 license. | https://github.com/oss-review-toolkit/ort | 2026-12-11 |
| `ev-002` | Official ORT documentation describes analyser/scanner/advisor/report stages, licence/copyright findings, and SBOM/report outputs. | https://oss-review-toolkit.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable ORT version was not pinned in this entry; check GitHub releases before pinning. Analyser/package-manager support and advisor services vary by release; verify per ecosystem.
