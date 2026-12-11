---
schema_version: "2.0.0"
id: "tech:osv-scanner"
record_revision: 1
kind: "developer_tool"
name: "OSV-Scanner"
aliases: ["osv", "google-osv-scanner"]
summary: "Google's open-source vulnerability scanner matching lockfiles, SBOMs, Git commits, and container images against the distributed OSV.dev advisory database."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "go", "cli-first", "containers"]
maintainer:
  name: "Google Open Source Security Team"
  type: "company"
  url: "https://google.github.io/osv-scanner/"
external_ids:
  purl: "pkg:golang/github.com/google/osv-scanner/v2"
  github_repo: "google/osv-scanner"
  context7_id: "/google/osv-scanner"
links:
  official_site: null
  documentation: "https://google.github.io/osv-scanner/"
  repository: "https://github.com/google/osv-scanner"
  changelog: "https://github.com/google/osv-scanner/releases"
  security_advisories: "https://github.com/google/osv-scanner/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 CLI querying the free public OSV.dev advisory database or offline database dumps."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "v2.x architecture powered by OSV-SCALIBR extractors for lockfiles, containers, and guided remediation; v2.6.0 verified on 2026-12-01."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.6.0"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want fast, vendor-neutral CI dependency vulnerability gates across npm/pnpm, PyPI/uv, Go, Cargo, Maven, CycloneDX/SPDX SBOMs, and OCI container images."
      evidence_ids: ["ev-002"]
    - statement: "You need SARIF output for GitHub Code Scanning, explicit expiring vulnerability ignores in osv-scanner.toml, or guided lockfile remediation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need runtime DAST probing, custom application SAST dataflow rules, or hardcoded secret detection (pair with Semgrep or Gitleaks)."
      evidence_ids: ["ev-002"]
    - statement: "You require commercial enterprise license-compliance workflows beyond dependency CVE/advisory matching."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Queries open, high-precision OSV.dev ecosystem advisories with no paid seat limits, while call-graph reachability analysis is only available for select languages."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Scans go.mod, Go binaries, and supports Go call-analysis reachability to filter unreachable CVEs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pnpm"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Parses pnpm-lock.yaml directly to match transitive npm packages against OSV advisories."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:uv"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Parses uv.lock and requirements files to detect vulnerable Python packages in PyPI advisories."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Scans OCI/Docker container image layers for OS package and language dependency vulnerabilities."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network"]
  trust_notes: "Default online mode transmits package names and versions (not source code) to api.osv.dev; use --offline with local OSV database mirrors in air-gapped networks."
evidence:
  - id: "ev-001"
    claim: "OSV-Scanner v2.6.0 is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/google/osv-scanner/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official docs detail v2 scan subcommands, lockfile/SBOM/container scanning, osv-scanner.toml ignores, offline mode, and guided remediation."
    source_url: "https://google.github.io/osv-scanner/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official repository for OSV-Scanner contains source code, README, and project documentation."
    source_url: "https://github.com/google/osv-scanner"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official security page for OSV-Scanner provides the project vulnerability reporting and advisory channel."
    source_url: "https://github.com/google/osv-scanner/security/advisories"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact language coverage for experimental call-graph reachability and automated fix subcommands evolves across 2.x minor releases."
spec:
  interface: "cli"
  install_methods: ["homebrew", "go_install", "docker", "binary_release", "github_action"]
  primary_workflows: ["lockfile_vulnerability_scanning", "sbom_scanning", "container_image_scanning", "guided_remediation"]
  config_files: ["osv-scanner.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# OSV-Scanner

## Overview
OSV-Scanner is Google's Apache-2.0 vulnerability scanner built in Go that identifies known security vulnerabilities in project lockfiles, SBOMs (CycloneDX and SPDX), Git commit histories, and OCI container images. Powered by the Open Source Vulnerabilities (`osv.dev`) schema and OSV-SCALIBR extractors in v2, it aggregates advisories from GHSA, PyPA, Go Vulnerability Database, RustSec, Debian, Alpine, and NVD with exact affected version range matching.

## When to use
- Adding a free, zero-account supply-chain vulnerability check to pull requests and scheduled CI runs across polyglot repositories.
- Auditing `pnpm-lock.yaml`, `package-lock.json`, `uv.lock`, `Cargo.lock`, `go.mod`, and container base images with SARIF reporting.
- Managing documented, time-bounded risk acceptances for non-exploitable transitive advisories in `osv-scanner.toml`.

## When to avoid
- Scanning custom first-party application code for SQL injection, XSS, or secret leaks (OSV-Scanner targets known dependency advisories, not SAST or secret scanning).
- Organizations that need a managed web portal with ticketing workflows out of the box without integrating SARIF into GitHub Security or a SIEM.

## Installation and setup
Install OSV-Scanner via Homebrew, Go, or Docker:

```bash
# macOS / Linux (Homebrew)
brew install osv-scanner

# Or install the pinned v2 Go binary
go install github.com/google/osv-scanner/v2/cmd/osv-scanner@v2.6.0
```

## Configuration and usage
Scan a repository recursively, a container image, or generate SARIF output for CI:

```bash
# Scan all lockfiles and manifests in the current repository
osv-scanner scan source -r .

# Emit SARIF for GitHub Code Scanning
osv-scanner scan source -r --format sarif --output osv.sarif .

# Scan a built OCI container archive
osv-scanner scan image --archive app-image.tar
```

Document temporary vulnerability exceptions with mandatory expiry dates in `osv-scanner.toml`:

```toml
[[IgnoredVulns]]
id = "GHSA-xxxx-yyyy-zzzz"
ignoreUntil = 2027-01-15
reason = "Affected XML parser code path is not reachable in our CLI build."
```

For air-gapped environments, download OSV ecosystem databases once and run with `--offline --download-offline-databases` in a build-prep step, then `--offline` during isolated scans.

## Limitations and trade-offs
- Transitive vulnerability alerts can create noise when an advisory affects an unused function; reachability call analysis currently covers only specific ecosystems (such as Go).
- Online scans rely on reaching `api.osv.dev` unless you maintain local offline OSV database snapshots.
- Upgrading from v1 to v2 changed top-level CLI subcommands (`osv-scanner scan source` and `osv-scanner scan image`).

## Security and trust
- Online queries send only extracted package names, ecosystems, versions, or commit hashes to `api.osv.dev`, never proprietary source files; still evaluate whether private internal package names should be excluded or scanned offline.
- Always set `ignoreUntil` expiration dates in `osv-scanner.toml` so suppressed CVEs automatically resurface for periodic re-evaluation.

## Version notes
- `v2.6.0` is the latest verified stable release as of 2026-12-01.
- The `v2.x` line consolidated scanning under `osv-scanner scan` subcommands and integrated OSV-SCALIBR extractors for broader lockfile and container coverage.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.6.0` and `Apache-2.0` license | GitHub releases | 2026-12-01 |
| `ev-002` | Lockfile/SBOM/image scanning, config, offline mode | google.github.io/osv-scanner | 2026-12-01 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Language-by-language availability of call-graph reachability and guided remediation flags continues to expand across `2.x` minors.
