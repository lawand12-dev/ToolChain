---
schema_version: "2.0.0"
id: "tech:nuclei"
record_revision: 1
kind: "developer_tool"
name: "Nuclei"
aliases: ["ProjectDiscovery Nuclei", "nuclei scanner"]
summary: "MIT-licensed fast vulnerability scanner by ProjectDiscovery that probes applications, infrastructure, and cloud targets with a vast community template library over HTTP, DNS, and network protocols."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "security", "vulnerability-scanning", "sast", "cli-first", "go"]
maintainer:
  name: "ProjectDiscovery"
  type: "company"
  url: "https://projectdiscovery.io"
external_ids:
  github_repo: "projectdiscovery/nuclei"
  context7_id: "/projectdiscovery/nuclei"
links:
  official_site: "https://projectdiscovery.io"
  documentation: "https://docs.projectdiscovery.io/opensource/nuclei/overview"
  repository: "https://github.com/projectdiscovery/nuclei"
  changelog: "https://github.com/projectdiscovery/nuclei/releases"
  security_advisories: "https://github.com/projectdiscovery/nuclei/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source scanner; optional ProjectDiscovery cloud dashboard features are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; v3.11.1 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.11.1"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need fast, template-driven probing of web apps and infrastructure for known CVEs and misconfigurations (for example Log4j-class checks)."
      evidence_ids: ["ev-002"]
    - statement: "You want programmable scan scope (URLs, IP ranges, ASN, file inputs) runnable in CI or as a bug-bounty staple."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only own the scanned system and need authenticated deep SAST of your own code; use Semgrep/CodeQL-class tools instead."
      evidence_ids: ["ev-002"]
    - statement: "Targets are not yours to test; Nuclei templates actively probe and can trigger alerts or impact production services."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Huge community template coverage and speed, traded against active-probing noise and template trust management."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:owasp-zap"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both are open-source web vulnerability scanners; ZAP is a full DAST proxy suite, Nuclei is a template-driven multi-protocol prober."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both scan for vulnerabilities; Trivy focuses on containers, filesystems, and IaC artifacts, Nuclei on live network targets."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:semgrep"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Nuclei covers runtime exposure of deployed systems; Semgrep covers source-code patterns before deployment."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Template scans run as CI steps against staging endpoints to catch known-CVE exposure before release."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "filesystem_write"]
  trust_notes: "Only scan systems you own or are authorized to test; templates are executable probes from a community supply chain — pin nuclei and template versions, and rate-limit aggressive scans."
evidence:
  - id: "ev-001"
    claim: "Nuclei v3.11.1 is published on GitHub by ProjectDiscovery under the MIT license."
    source_url: "https://github.com/projectdiscovery/nuclei/releases/tag/v3.11.1"
    source_tier: "tier1_official_primary"
    version_scope: "3.11.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official overview describes Nuclei as a fast vulnerability scanner for modern applications, infrastructure, cloud platforms, and networks with a community template library."
    source_url: "https://docs.projectdiscovery.io/opensource/nuclei/overview"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official running guide documents template types (HTTP, DNS, network, workflows), target specification, and scan flags."
    source_url: "https://docs.projectdiscovery.io/opensource/nuclei/running"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for projectdiscovery/nuclei lists the versioned release stream including v3.11.1."
    source_url: "https://github.com/projectdiscovery/nuclei/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Default template repository commit/tag pairing with nuclei v3.11.1 should be pinned from the official templates release when reproducing a scan."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release", "homebrew", "docker"]
  primary_workflows: ["vulnerability_template_scanning", "cve_exposure_checks", "misconfiguration_probing", "workflow_based_multi_step_scans"]
  config_files: ["~/.config/nuclei/config.yaml", "template YAML files"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Nuclei

## Overview
Nuclei is ProjectDiscovery's MIT-licensed vulnerability scanner. Instead of a crawler-first DAST engine, it sends templated probes — YAML definitions describing requests and matchers for HTTP, DNS, network, headless, and workflow templates — at applications, infrastructure, cloud platforms, and networks. A vast community template library covers known CVEs (Log4j-class issues) and common misconfigurations, targets can be URLs, IP ranges, ASN ranges, or files, and results stream to JSON/SARIF-style outputs for CI consumption.

## When to use
- Fast known-vulnerability exposure checks against staging or production-from-the-outside surfaces you own.
- Bug-bounty and asset-monitoring sweeps where template breadth beats deep authenticated analysis.
- CI gates that probe deployed previews for critical CVE templates before promotion.

## When to avoid
- Deeply authenticated testing of your own codebase (that is SAST's job) or black-box crawling with session fuzzing (ZAP).
- Any target you are not authorized to actively probe.

## Installation and setup
Install the pinned release with Go (or grab the matching binary release):

```bash
go install github.com/projectdiscovery/nuclei/v3/cmd/nuclei@v3.11.1
nuclei -version
nuclei -update-templates   # fetch the official template library
```

## Configuration and usage
Run CVE templates against an authorized target with conservative rate limits:

```bash
nuclei -u https://staging.example.com -t cves/ -rl 50 -jsonl -o findings.jsonl
nuclei -l targets.txt -tags exposure,misconfig -stats
```

Write a focused template for your own checks when none exists:

```yaml
id: example-header-check
info:
  name: Example security header check
  severity: info
http:
  - method: GET
    path:
      - "{{BaseURL}}/"
    matchers:
      - type: header
        name: Strict-Transport-Security
```

## Limitations and trade-offs
- Template quality varies across the community library; a template is code with network side effects.
- No authenticated crawl/session handling comparable to full DAST suites.
- Aggressive templates can look like attacks to WAFs and may impact fragile staging systems if unthrottled.

## Security and trust
- Run only against authorized targets with written scope; active probing is legally and operationally distinct from passive scanning.
- Pin both the nuclei binary and the template set version for reproducible results; review custom templates before use.
- Keep scan output (which enumerates your exposure) access-controlled like an audit report.

## Version notes
- `v3.11.1` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT).
- Templates update on their own cadence; record the template version alongside every scan report.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.11.1` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Scanner purpose, templates, target scope | ProjectDiscovery Nuclei overview | 2026-12-11 |
| `ev-003` | Template types and running a scan | ProjectDiscovery running guide | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Default template repository version pairing with nuclei v3.11.1 should be pinned from the official templates release when reproducing a scan.
