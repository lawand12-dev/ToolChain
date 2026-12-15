---
schema_version: "2.0.0"
id: "tech:jq"
record_revision: 2
kind: "developer_tool"
name: "jq"
aliases: ["jq filter"]
summary: "MIT-licensed command-line JSON processor whose filter language transforms, queries, and restructures JSON in shell pipelines."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first"]
maintainer:
  name: "jqlang contributors"
  type: "community"
  url: "https://jqlang.org"
external_ids:
  github_repo: "jqlang/jq"
links:
  official_site: "https://jqlang.org"
  documentation: "https://jqlang.org/manual/"
  repository: "https://github.com/jqlang/jq"
  changelog: "https://github.com/jqlang/jq/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source command-line tool."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  note: "Reference JSON filter for Unix pipelines; version 1.7+ is maintained by jqlang after the original stedolan project."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.8.2
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need to query, reshape, or validate JSON from APIs and CLI tools inside shell pipelines and scripts.", evidence_ids: ["ev-002"]}
    - {statement: "You want a small, composable filter language for logs, config files, and CI step output.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your data is YAML/TOML/CSV-native and converting through JSON loses fidelity (prefer Nushell structured pipelines).", evidence_ids: ["ev-002"]}
    - {statement: "You need streaming processing of huge JSON lines at scale beyond jq's in-memory model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ubiquitous, expressive JSON filtering in pipelines, traded against a terse filter syntax and whole-document processing.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nushell", relation: "alternative_to", conditions: "Both process structured data in terminals; jq filters JSON text, Nushell pipelines typed values natively.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ripgrep", relation: "works_with", conditions: "jq and ripgrep commonly chain in shell pipelines: search text or logs, then reshape matching JSON.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:curl", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "curl commonly fetches JSON over HTTP that is then piped through jq filters in shell pipelines.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["stdin_stdout", "filesystem_read"]
  trust_notes: "jq filters are programs: review filter files from untrusted sources; never feed secrets through jq output in CI logs."
evidence:
  - {id: "ev-001", claim: "The official jqlang/jq repository publishes jq under the MIT licence.", source_url: "https://github.com/jqlang/jq", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official jq manual documents filter syntax, string interpolation, operators, and input/output options.", source_url: "https://jqlang.org/manual/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official jqlang/jq release jq-1.8.2 publishes jq 1.8.2."
    source_url: "https://github.com/jqlang/jq/releases/tag/jq-1.8.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.8.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget", "binary_release"]
  primary_workflows: ["json_querying", "json_transformation", "pipeline_filtering", "ci_output_processing"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# jq

## Overview

jq is the standard command-line JSON processor. Its filter language selects fields, iterates arrays, reshapes objects, and computes new values, making it the glue between APIs, logs, and shell scripts. Input is JSON (or raw text with flags), output is JSON text ready for the next pipeline stage.

## When to use

- You need to query, reshape, or validate JSON from APIs and CLI tools inside shell pipelines and scripts.
- You want a small, composable filter language for logs, config files, and CI step output.

## When to avoid

- Your data is YAML/TOML/CSV-native and converting through JSON loses fidelity (prefer Nushell structured pipelines).
- You need streaming processing of huge JSON lines at scale beyond jq's in-memory model.

## Installation and setup

Install from your package manager:

```bash
brew install jq
jq --version
```

## Configuration and usage

There is no config file; filters are command-line programs. Extract fields and reshape objects with pipes:

```bash
echo '{"service":"api","ok":true,"count":3}' | jq '{service, ok, double: (.count * 2)}'
jq -r '.[] | select(.ok) | .service' services.json
```

Use `-r` for raw strings, `-c` for compact output in logs, and `--arg` for safe variable interpolation.

## Limitations and trade-offs

- Large JSON documents are loaded wholly into memory; NDJSON stream tools suit gigabyte inputs better.
- Filter syntax is terse and quoting-heavy in shells; store complex filters in files.
- JSON-only: YAML/TOML inputs need conversion first (for example `yq`).

## Security and trust

- Treat filter files from untrusted repos as code and review them before running in CI.
- Avoid echoing tokens through jq in pipeline logs; the filtered output inherits whatever secrets the input contained.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- jq 1.7 moved maintenance to jqlang; distro packages may still carry older 1.6/1.7 builds.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | jq repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official jq manual | jqlang.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
