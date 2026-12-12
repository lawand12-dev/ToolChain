---
schema_version: "2.0.0"
id: "tech:oss-review-toolkit"
record_revision: 1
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
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "101.0.0"
  lts: null
  tracked_majors: []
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
  - id: ev-003
    claim: "GitHub latest release confirms oss-review-toolkit/ort latest stable version 101.0.0 (accessed 2026-12-12)."
    source_url: https://github.com/oss-review-toolkit/ort/releases/tag/101.0.0
    source_tier: tier2_registry_advisory
    version_scope: "101.0.0"
    observed_at: '2026-12-12'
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
