---
schema_version: "2.0.0"
id: "tech:httpie"
record_revision: 3
kind: "developer_tool"
name: "HTTPie"
aliases: ["HTTPie CLI", "http command"]
summary: "BSD-3-Clause command-line HTTP and API testing client with expressive syntax, built-in JSON handling, colorized output, persistent sessions, and wget-like downloads."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-client", "cli-first", "python", "debugging", "testing", "terminal"]
maintainer:
  name: "HTTPie"
  type: "company"
  url: "https://httpie.io"
external_ids:
  github_repo: "httpie/cli"
  pypi_package: "httpie"
  purl: "pkg:pypi/httpie"
  context7_id: "/httpie/cli"
links:
  official_site: "https://httpie.io"
  documentation: "https://httpie.io/docs"
  repository: "https://github.com/httpie/cli"
  changelog: "https://github.com/httpie/cli/releases"
  security_advisories: "https://github.com/httpie/cli/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source CLI is free; the separate HTTPie desktop app has its own licensing."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "CLI in maintenance cadence (last release 3.2.4 in Nov 2024, repo pushed Dec 2024); v3.2.4 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.2.4"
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
    - statement: "You are debugging APIs from a terminal and want JSON in/out, sessions, and readable errors without writing curl quoting by hand."
      evidence_ids: ["ev-002", "ev-003"]
    - statement: "You need scriptable HTTP checks in CI or shell runbooks with forms, uploads, proxies, and authentication flags."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your team needs shared, git-versioned request collections and environments; use Bruno for that workflow."
      evidence_ids: ["ev-002"]
    - statement: "You need a GUI workspace with mock servers and visual history; use a desktop API client instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Terminal speed and human-friendly syntax, traded against no collection model and a slower CLI release cadence."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:bruno"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both test APIs locally; HTTPie is a terminal client with sessions, Bruno is a GUI/CLI with git-backed .bru collections."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:insomnia"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both are API clients; Insomnia centers on a desktop workspace, HTTPie on shell-native commands and scripting."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gh-cli"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Complements gh by probing raw HTTP endpoints and webhooks that gh's typed commands do not expose."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: ">=3.9"
    conditions: "Implemented in Python and installed from PyPI; runs wherever the pinned Python is a supported interpreter."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: tech:defusedxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests-toolbelt
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:responses
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:werkzeug
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pyopenssl
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "filesystem_read"]
  trust_notes: "Sessions persist auth headers on disk; never share session files or use --verify=no against production, and pin the pip version in automation."
  advisories:
  - id: PYSEC-2023-242
    severity: null
    cvss_vector: "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N"
    cvss_score: 7.4
    fixed_in: null
    url: https://osv.dev/vulnerability/PYSEC-2023-242
  advisories_checked_at: "2026-12-11"
evidence:
  - id: "ev-001"
    claim: "HTTPie CLI 3.2.4 is published on GitHub and PyPI under the BSD-3-Clause license."
    source_url: "https://github.com/httpie/cli/releases/tag/3.2.4"
    source_tier: "tier1_official_primary"
    version_scope: "3.2.4"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official HTTPie CLI page describes expressive syntax, first-class JSON, colorized output, persistent sessions, forms/uploads, HTTPS/proxies/auth, and wget-like download mode."
    source_url: "https://httpie.io/cli"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The httpie/cli repository describes HTTPie as a human-friendly command-line HTTP client for testing, debugging, and interacting with APIs."
    source_url: "https://github.com/httpie/cli"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official HTTPie site splits documentation between the desktop app and the CLI, with the CLI positioned as the HTTP and API testing client."
    source_url: "https://httpie.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:defusedxml for tech:httpie: PyPI requires_dist of httpie@3.2.4: defusedxml>=0.6.0 (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:httpie: PyPI requires_dist of httpie@3.2.4: requests[socks]>=2.22.0 (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:httpie: PyPI requires_dist of httpie@3.2.4: Pygments>=2.5.2 (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:requests-toolbelt for tech:httpie: PyPI requires_dist of httpie@3.2.4: requests-toolbelt>=0.9.1 (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:httpie: PyPI requires_dist of httpie@3.2.4: setuptools (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:httpie: PyPI requires_dist of httpie@3.2.4: rich>=9.10.0 (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:httpie: PyPI requires_dist of httpie@3.2.4: importlib-metadata>=1.4.0; python_version < "3.8" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:httpie: PyPI requires_dist of httpie@3.2.4: colorama>=0.2.4; sys_platform == "win32" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:httpie: PyPI requires_dist of httpie@3.2.4: pytest; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:responses for tech:httpie: PyPI requires_dist of httpie@3.2.4: responses; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:httpie: PyPI requires_dist of httpie@3.2.4: pytest-mock; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:werkzeug for tech:httpie: PyPI requires_dist of httpie@3.2.4: werkzeug<2.1.0; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pyopenssl for tech:httpie: PyPI requires_dist of httpie@3.2.4: pyopenssl; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:httpie: PyPI requires_dist of httpie@3.2.4: pytest-cov; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:httpie: PyPI requires_dist of httpie@3.2.4: pyyaml; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:httpie: PyPI requires_dist of httpie@3.2.4: wheel; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:httpie: PyPI requires_dist of httpie@3.2.4: Jinja2; extra == "dev" (source: https://pypi.org/pypi/httpie/json).'
    source_url: https://pypi.org/pypi/httpie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Whether the CLI resumes faster releases under the desktop-app-focused roadmap should be rechecked against the GitHub releases page at next review."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "homebrew", "scoop", "apt"]
  primary_workflows: ["api_request_testing", "http_debugging", "session_based_auth_requests", "file_upload_and_download"]
  config_files: ["~/.config/httpie/sessions/", "HTTPie session files"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# HTTPie

## Overview
HTTPie is a BSD-3-Clause command-line HTTP client written in Python, providing `http` and `https` commands with a natural syntax: `http POST url key=value` sends JSON, `key@file` uploads, and headers are bare `Key:Value` arguments. It formats and colorizes output, handles JSON by default, persists authenticated sessions between calls, supports forms and file uploads, proxies and HTTPS verification, and a wget-like `--download` mode. It targets testing, debugging, and general API interaction from terminals and scripts.

## When to use
- Quick terminal probes of REST/JSON APIs: auth headers, payloads, status lines, and timing without GUI state.
- Shell scripts and CI smoke checks that need readable failure output and exit codes.
- Downloading files with resumable, progress-showing semantics instead of hand-rolled curl flags.

## When to avoid
- Team-shared collections that must live in git with environments and assertions; Bruno fits that model better.
- GUI-driven exploration with mock servers, history panels, and shareable workspaces.

## Installation and setup
Install the pinned release from PyPI (isolated via pipx or in a virtual environment):

```bash
pip install httpie==3.2.4
http --version
```

## Configuration and usage
Send JSON to a test endpoint, then reuse a stored session for authenticated calls:

```bash
http --json POST https://pie.dev/post name=pie flavor="pumpkin pie"

http --session=logged-in -a USERNAME pie.dev/get API-Key:123
http --session=logged-in -a USERNAME pie.dev/headers
```

Download a file with progress and redirect following:

```bash
http --download https://pie.dev/image
```

## Limitations and trade-offs
- No collection/environment model in git; reusable request sets live in shell history or scripts.
- The CLI releases on a maintenance cadence since 3.2.4 (Nov 2024) while vendor focus sits on the desktop app.
- Session files store credentials on disk; sharing them leaks auth material.

## Security and trust
- Treat saved sessions (`http --session=...`) as credential stores: keep them out of repos and shared machines.
- Never disable TLS verification (`--verify=no`) against production endpoints.
- Pin `httpie==3.2.4` in automation images so output formats stay stable.

## Version notes
- `3.2.4` is the latest verified stable release as of 2026-12-11 (GitHub release Nov 2024, BSD-3-Clause; PyPI `httpie 3.2.4` matches).
- Software status is maintenance: the repository last pushed in Dec 2024 with no newer CLI release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.2.4` and `BSD-3-Clause` license | GitHub release | 2026-12-11 |
| `ev-002` | Syntax, JSON, sessions, downloads | httpie.io/cli | 2026-12-11 |
| `ev-003` | Human-friendly CLI positioning | GitHub repository | 2026-12-11 |
| `ev-004` | CLI vs desktop documentation split | httpie.io/docs | 2026-12-11 |

**Unknowns:** Whether the CLI resumes faster releases under the desktop-app-focused roadmap should be rechecked against the GitHub releases page at next review.
