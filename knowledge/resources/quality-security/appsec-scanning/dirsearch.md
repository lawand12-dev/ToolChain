---
schema_version: "2.0.0"
id: "tech:dirsearch"
record_revision: 2
kind: "developer_tool"
name: "dirsearch"
aliases: []
summary: "dirsearch is a Python web path discovery tool that brute-forces directories, files, and extensions against authorised web targets from wordlists."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source", "gpl", "security", "cli-first", "local-first"]
maintainer: {name: "dirsearch contributors", type: "community", url: "https://github.com/maurosoria/dirsearch"}
external_ids:
  github_repo: "maurosoria/dirsearch"
links:
  official_site: null
  documentation: "https://github.com/maurosoria/dirsearch/blob/HEAD/docs/index.md"
  repository: "https://github.com/maurosoria/dirsearch"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/maurosoria/dirsearch/security/advisories"
license: {spdx: "GPL-2.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GPL-2.0-licensed open-source Python path-discovery tool distributed via PyPI, Git, release binaries, and Docker.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Wordlist-driven path/extension brute-forcing with recursion, status filtering, proxy support, and report output; requires Python 3.11+ per official README."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.5.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2014-07-18"
fit:
  use_when:
    - statement: "Authorised web assessments and staging audits discovering forgotten admin panels, backups, config files, and undocumented endpoints via wordlists."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any target without written authorisation, production rate-limited APIs where brute-force volume would cause harm, and code-level source auditing questions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature wordlist/filter/recursion engine for path discovery, at the cost of very noisy request volume that must be scoped, throttled, and cleaned up after."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:ffuf", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare dirsearch's wordlist-and-filter Python approach with ffuf's faster fuzzing engine for authorised content discovery.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nmap", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Use Nmap first for authorised host/port scope, then point dirsearch only at in-scope web services and paths.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "dirsearch requires Python 3.11 or higher."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "scan_target_access"]
  trust_notes: "AUTHORIZED USE ONLY: run dirsearch only against systems you own or are contracted to assess, within written scope, against staging wherever possible; brute-force traffic can trip rate limits and WAFs."
evidence:
  - {id: "ev-001", claim: "dirsearch's official repository states the GNU General Public License version 2 (README license badge and License section).", source_url: "https://github.com/maurosoria/dirsearch", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official dirsearch documentation describes wordlists, CLI options, sessions, and scan configuration.", source_url: "https://github.com/maurosoria/dirsearch/blob/HEAD/docs/index.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official maurosoria/dirsearch release v0.5.0 confirms latest stable version 0.5.0.", source_url: "https://github.com/maurosoria/dirsearch/releases/tag/v0.5.0", source_tier: "tier1_official_primary", version_scope: "0.5.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official maurosoria/dirsearch releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/maurosoria/dirsearch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dirsearch repository README states dirsearch requires Python 3.11 or higher."
    source_url: "https://github.com/maurosoria/dirsearch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable dirsearch version was not pinned in this entry; check GitHub releases/PyPI before pinning."
  - "No standalone LICENSE file was located at the repository root in this pass; GPL-2.0 claim rests on the official README statements."
spec:
  interface: "cli"
  install_methods: ["pip", "git_clone", "docker", "binary_release"]
  primary_workflows: ["web_path_discovery"]
  config_files: ["config.ini"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# dirsearch

## Overview
dirsearch is a web path discovery (brute-forcing) tool written in Python. Given a base URL and wordlists, it requests candidate paths with configurable extensions (`php,html,js`, `%EXT%` templates, category wordlists), filters responses by status/size/text, recurses into found directories, and can save sessions and emit reports. Per the official README it requires Python 3.11 or newer; a Rust native backend is opt-in for source installs in recent versions.

## When to use
- Authorised web assessments and staging audits discovering forgotten admin panels, backups, config files, and undocumented endpoints via wordlists.
- Authorised penetration tests and staging hardening checks hunting exposed paths, old backups, and undocumented endpoints.

## When to avoid
- Any target without written authorisation, production rate-limited APIs where brute-force volume would cause harm, and code-level source auditing questions.
- Unauthorised targets, fragile production services that cannot absorb thousands of 404s, and any use as a vulnerability verdict — found paths still need manual assessment.

## Installation and setup
Install dirsearch pinned (pipx isolates dependencies):

```bash
pipx install dirsearch
dirsearch -u https://staging.example.test -e php,html,js
```

Keep wordlists and extensions scoped to the engagement; run at throttled rates from an identified host with abuse contacts in the scope document.

## Configuration and usage
Tune wordlists, filters, and recursion per target (options per pinned version docs):

```text
# AUTHORIZED staging target only
# dirsearch -u https://staging.example.test -e php,html,js -w /path/to/wordlist -r
dirsearch -u https://staging.example.test -e php,html,js --exclude-status=404
```

Save sessions/reports with the engagement evidence, and remove any test artefacts from staging when the authorised run finishes.

## Limitations and trade-offs
- Mature wordlist/filter/recursion engine for path discovery, at the cost of very noisy request volume that must be scoped, throttled, and cleaned up after.
- Coverage is exactly the wordlist plus extensions tried: custom application routes absent from wordlists will be missed regardless of scan size.

## Security and trust
- AUTHORIZED USE ONLY: run dirsearch only against systems you own or are contracted to assess, within written scope, against staging wherever possible; brute-force traffic can trip rate limits and WAFs.
- AUTHORIZED USE ONLY: run dirsearch only against systems you own or are contracted to assess, within written scope; its brute-force traffic is indistinguishable from hostile scanning to defenders.

## Version notes
- dirsearch releases change wordlists, defaults (config.ini), and optional native backends; pin the version per engagement and record wordlist versions with results.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | dirsearch's official repository states the GNU General Public License version 2 (README license badge and License section). | https://github.com/maurosoria/dirsearch | 2026-12-11 |
| `ev-002` | Official dirsearch documentation describes wordlists, CLI options, sessions, and scan configuration. | https://github.com/maurosoria/dirsearch/blob/HEAD/docs/index.md | 2026-12-11 |

**Unknowns:** Exact latest stable dirsearch version was not pinned in this entry; check GitHub releases/PyPI before pinning. No standalone LICENSE file was located at the repository root in this pass; GPL-2.0 claim rests on the official README statements.
